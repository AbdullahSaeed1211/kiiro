import { WorkflowEntrypoint, type WorkflowEvent, type WorkflowStep } from 'cloudflare:workers'
import { NonRetryableError } from 'cloudflare:workflows'
import { ensureDatabase, deleteDatabase, ensureBucket, deleteBucket, deleteWorker, ProvisionError, type CloudflareEnv } from './cloudflare'
import { dispatchProvisionJob, type RunnerEnv } from './runner'
import { sendOwnerInvitation } from './mail'

/**
 * Provisioning saga for one hosted workspace.
 *
 * Before the pivot (the runner reporting a seeded workspace), every step registers a compensation.
 * Any failure there fails the instance, and Workflows runs the compensations in reverse order:
 * delete the Worker, the bucket and the database, then mark the request failed. Nothing is left
 * half-built and nothing keeps costing money.
 *
 * After the pivot the workspace exists and may already hold the owner's data, so nothing may roll
 * it back. Those steps retry; if they still fail, the request becomes `needs_attention` and the
 * instance completes without failing, so no compensation can run.
 */

export type SagaEnv = CloudflareEnv & RunnerEnv & {
  DB: D1Database
  PROVISION: Workflow<ProvisionParams>
  RESEND_API_KEY?: string
  NOTIFY_FROM: string
  NOTIFY_TO: string
}

/** `failAt` exists for rehearsals in dry-run mode only; it is ignored when PROVISIONER is live. */
export type ProvisionParams = { signupId: string; failAt?: 'create-bucket' | 'runner' | 'after-pivot' }

type Provisioned = { ok: boolean; error?: string; invitationUrl?: string }

const RETRY = { retries: { limit: 5, delay: '10 seconds' as const, backoff: 'exponential' as const }, timeout: '2 minutes' as const }
const UNDO = { retries: { limit: 5, delay: '15 seconds' as const, backoff: 'exponential' as const }, timeout: '2 minutes' as const }

async function log(db: D1Database, signupId: string, step: string, kind: 'forward' | 'rollback' | 'note', detail = ''): Promise<void> {
  await db.prepare('INSERT INTO saga_events (signup_id, at, step, kind, detail) VALUES (?, ?, ?, ?, ?)')
    .bind(signupId, new Date().toISOString(), step, kind, detail.slice(0, 500)).run()
}
async function setStatus(db: D1Database, signupId: string, status: string): Promise<void> {
  await db.prepare('UPDATE signups SET status = ?, updated_at = ? WHERE id = ?').bind(status, new Date().toISOString(), signupId).run()
}
/** Turns a permanent provisioning error into one Workflows will not retry. */
function rethrow(error: unknown): never {
  if (error instanceof ProvisionError && error.permanent) throw new NonRetryableError(error.message)
  throw error
}

type Signup = { id: string; status: string; workspace: string; subdomain: string; template: string; currency: string; timezone: string; locale: string; brand_color: string; owner_name: string; owner_email: string }

export class ProvisionWorkspace extends WorkflowEntrypoint<SagaEnv, ProvisionParams> {
  async run(event: WorkflowEvent<ProvisionParams>, step: WorkflowStep): Promise<{ status: string }> {
    const { signupId } = event.payload
    const rehearsal = this.env.PROVISIONER !== 'live' ? event.payload.failAt : undefined
    const db = this.env.DB

    // 1. Claim the request. Only a request still in `requested` can start, so two operators
    //    approving at once cannot start two sagas. Compensation: the request ends `failed`.
    const signup = await step.do('claim request', RETRY, async () => {
      const row = await db.prepare(
        "UPDATE signups SET status = 'provisioning', workflow_id = ?, updated_at = ? WHERE id = ? AND status = 'requested' RETURNING *",
      ).bind(event.instanceId, new Date().toISOString(), signupId).first<Signup>()
      if (!row) {
        const current = await db.prepare('SELECT status, workflow_id FROM signups WHERE id = ?').bind(signupId).first<{ status: string; workflow_id: string | null }>()
        // A retried claim that already succeeded for this instance is not a conflict.
        if (current?.workflow_id === event.instanceId && current.status === 'provisioning') {
          return db.prepare('SELECT * FROM signups WHERE id = ?').bind(signupId).first<Signup>() as Promise<Signup>
        }
        throw new NonRetryableError(`request ${signupId} is ${current?.status ?? 'missing'}, not requested`)
      }
      await log(db, signupId, 'claim request', 'forward', `instance ${event.instanceId}`)
      return row
    }, {
      rollback: async ({ error }) => {
        // A failed claim still takes part in rollback. Only release a request this instance holds,
        // so the loser of a race between two approvals never fails the winner's workspace.
        const released = await db.prepare(
          "UPDATE signups SET status = 'failed', updated_at = ? WHERE id = ? AND workflow_id = ? AND status = 'provisioning'",
        ).bind(new Date().toISOString(), signupId, event.instanceId).run()
        await log(db, signupId, 'claim request', 'rollback', released.meta.changes
          ? `marked failed: ${error.message}`
          : `instance ${event.instanceId} never held the claim; left the request unchanged`)
      },
      rollbackConfig: UNDO,
    })

    const slug = signup.subdomain
    const resource = `ops-${slug}`

    // 2. Database. Compensation: delete it.
    const d1Id = await step.do('create database', RETRY, async () => {
      const id = await ensureDatabase(this.env, resource).catch(rethrow)
      await log(db, signupId, 'create database', 'forward', `${resource} ${id}`)
      return id
    }, {
      rollback: async ({ output }) => {
        if (output) await deleteDatabase(this.env, output as string)
        await log(db, signupId, 'create database', 'rollback', `deleted ${resource}`)
      },
      rollbackConfig: UNDO,
    })

    // 3. File bucket. Compensation: delete it.
    await step.do('create bucket', RETRY, async () => {
      if (rehearsal === 'create-bucket') throw new NonRetryableError('rehearsal: bucket creation failed')
      await ensureBucket(this.env, resource).catch(rethrow)
      await log(db, signupId, 'create bucket', 'forward', resource)
      return resource
    }, {
      rollback: async () => {
        await deleteBucket(this.env, resource)
        await log(db, signupId, 'create bucket', 'rollback', `deleted ${resource}`)
      },
      rollbackConfig: UNDO,
    })

    // 4. Deploy, migrate and seed in the runner. The compensation is registered when the job
    //    starts, so a runner that deployed and then failed still has its Worker removed.
    await step.do('start runner', RETRY, async () => {
      const result = await dispatchProvisionJob(this.env, {
        signupId, instanceId: event.instanceId, slug, workspace: signup.workspace, ownerName: signup.owner_name,
        ownerEmail: signup.owner_email, template: signup.template, timezone: signup.timezone, currency: signup.currency,
        locale: signup.locale, brandColor: signup.brand_color, d1Id,
      })
      if (result.permanentFailure) throw new NonRetryableError(result.permanentFailure)
      await log(db, signupId, 'start runner', 'forward', this.env.PROVISIONER === 'live' ? 'dispatched' : 'dry run')
      if (this.env.PROVISIONER !== 'live') {
        // Dry run: answer for the runner. The event is buffered until waitForEvent below.
        const instance = await this.env.PROVISION.get(event.instanceId)
        await instance.sendEvent({ type: 'provisioned', payload: rehearsal === 'runner' ? { ok: false, error: 'rehearsal: migration failed' } : { ok: true } })
      }
      return true
    }, {
      rollback: async () => {
        await deleteWorker(this.env, resource)
        await log(db, signupId, 'start runner', 'rollback', `deleted Worker ${resource}`)
      },
      rollbackConfig: UNDO,
    })

    const result = await step.waitForEvent<Provisioned>('wait for runner', { type: 'provisioned', timeout: '45 minutes' })
    if (!result.payload.ok) {
      // Fails the instance: compensations run newest first.
      await step.do('runner failed', async () => {
        await log(db, signupId, 'wait for runner', 'note', result.payload.error ?? 'runner reported a failure')
        throw new NonRetryableError(result.payload.error ?? 'runner reported a failure')
      })
    }

    // ---- Pivot: the workspace is seeded. From here on, only forward recovery. ----
    await step.do('pivot', async () => { await log(db, signupId, 'pivot', 'note', 'workspace seeded; rollback disabled') })

    const finished = await this.afterPivot(step, signup, result.payload.invitationUrl, rehearsal === 'after-pivot')
    return { status: finished }
  }

  /** Steps after the pivot. A failure here marks the request for attention instead of failing the instance. */
  private async afterPivot(step: WorkflowStep, signup: Signup, invitationUrl: string | undefined, rehearseFailure: boolean): Promise<string> {
    const db = this.env.DB
    try {
      await step.do('email owner invitation', { ...RETRY, retries: { ...RETRY.retries, limit: rehearseFailure ? 1 : 5 } }, async () => {
        if (rehearseFailure) throw new Error('rehearsal: email provider unavailable')
        if (!invitationUrl && this.env.PROVISIONER === 'live') throw new Error('the runner returned no owner invitation')
        if (invitationUrl) await sendOwnerInvitation(this.env, signup, invitationUrl)
        await log(db, signup.id, 'email owner invitation', 'forward', invitationUrl ? `sent to ${signup.owner_email}` : 'no invitation link (dry run)')
      })
      await step.do('mark ready', RETRY, async () => {
        await setStatus(db, signup.id, 'ready')
        await log(db, signup.id, 'mark ready', 'forward')
      })
      return 'ready'
    } catch (error) {
      await step.do('needs attention', RETRY, async () => {
        await setStatus(db, signup.id, 'needs_attention')
        await log(db, signup.id, 'needs attention', 'note', `forward recovery stopped: ${String(error)}`)
      })
      return 'needs_attention'
    }
  }
}
