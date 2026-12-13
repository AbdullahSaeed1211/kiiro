import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { parseSignup, provisionCommands } from './signup'
import { notifyOperator } from './notify'
import { verifySignature } from './provision/runner'
import type { ProvisionParams } from './provision/workflow'

export { ProvisionWorkspace } from './provision/workflow'

type Bindings = {
  DB: D1Database
  PROVISION: Workflow<ProvisionParams>
  PROVISIONER: string
  PROVISION_CALLBACK_SECRET?: string
  RESEND_API_KEY?: string
  ADMIN_TOKEN?: string
  NOTIFY_FROM: string
  NOTIFY_TO: string
  ALLOWED_ORIGINS: string
}

const app = new Hono<{ Bindings: Bindings }>()
const PER_IP_PER_HOUR = 5

app.use('/signup', async (c, next) =>
  cors({ origin: c.env.ALLOWED_ORIGINS.split(','), allowMethods: ['POST'], allowHeaders: ['Content-Type'], maxAge: 600 })(c, next),
)

app.get('/health', (c) => c.json({ status: 'ok' }))

/** A hashed client address, so rate limiting works without storing anyone's IP. */
async function ipHash(ip: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`kiiro-signup:${ip}`))
  return [...new Uint8Array(digest)].slice(0, 16).map((b) => b.toString(16).padStart(2, '0')).join('')
}

app.post('/signup', async (c) => {
  const origin = c.req.header('Origin')
  if (!origin || !c.env.ALLOWED_ORIGINS.split(',').includes(origin)) return c.json({ ok: false, error: 'This form only works on withkiiro.com.' }, 403)
  const body = await c.req.json<Record<string, unknown>>().catch(() => null)
  if (!body || typeof body !== 'object') return c.json({ ok: false, error: 'Invalid request.' }, 400)
  // Honeypot filled: answer as if it worked so bots learn nothing.
  if (typeof body.website === 'string' && body.website.trim()) return c.json({ ok: true })

  const parsed = parseSignup(body)
  if (!parsed.ok) return c.json({ ok: false, error: parsed.error }, 400)
  const f = parsed.value

  const ip = await ipHash(c.req.header('CF-Connecting-IP') ?? 'unknown')
  const since = new Date(Date.now() - 3_600_000).toISOString()
  const recent = await c.env.DB.prepare('SELECT COUNT(*) AS n FROM signups WHERE ip_hash = ? AND created_at > ?').bind(ip, since).first<{ n: number }>()
  if ((recent?.n ?? 0) >= PER_IP_PER_HOUR) return c.json({ ok: false, error: 'Too many requests. Try again in an hour.' }, 429)

  const id = crypto.randomUUID()
  try {
    await c.env.DB.prepare(
      `INSERT INTO signups (id, created_at, workspace, subdomain, template, team_size, currency, timezone, locale, brand_color,
        owner_name, owner_email, teammates, agents, mcp_clients, notes, ip_hash) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
    ).bind(id, new Date().toISOString(), f.workspace, f.subdomain, f.template, f.size, f.currency, f.timezone, f.locale, f.color,
      f.name, f.email, JSON.stringify(f.teammates), f.agents ? 1 : 0, JSON.stringify(f.clients), f.notes, ip).run()
  } catch (error) {
    if (String(error).includes('UNIQUE')) return c.json({ ok: false, error: `${f.subdomain}.withkiiro.com is already taken. Try another address.` }, 409)
    throw error
  }

  // The request is saved before the email goes out, so a mail failure never loses it.
  c.executionCtx.waitUntil(
    notifyOperator(c.env, id, f)
      .then((sent) => (sent ? c.env.DB.prepare('UPDATE signups SET notified = 1 WHERE id = ?').bind(id).run() : undefined))
      .catch((error) => console.error('signup notify failed', id, String(error))),
  )
  return c.json({ ok: true, id })
})

/** Operator view of requests, newest first, with the provisioning commands for each. */
/** Constant-time comparison of the bearer token with ADMIN_TOKEN. */
async function tokenMatches(given: string, expected: string): Promise<boolean> {
  const enc = new TextEncoder()
  const [a, b] = await Promise.all([crypto.subtle.digest('SHA-256', enc.encode(given)), crypto.subtle.digest('SHA-256', enc.encode(expected))])
  return crypto.subtle.timingSafeEqual(a, b)
}
app.use('/admin/*', async (c, next) => {
  if (!c.env.ADMIN_TOKEN) return c.json({ ok: false, error: 'Admin access is not configured.' }, 503)
  const header = c.req.header('Authorization') ?? ''
  const given = header.startsWith('Bearer ') ? header.slice(7) : ''
  if (!given || !(await tokenMatches(given, c.env.ADMIN_TOKEN))) return c.json({ ok: false, error: 'unauthorized' }, 401)
  await next()
})
app.get('/admin/signups', async (c) => {
  const status = c.req.query('status')
  const rows = await (status
    ? c.env.DB.prepare('SELECT * FROM signups WHERE status = ? ORDER BY created_at DESC LIMIT 100').bind(status)
    : c.env.DB.prepare('SELECT * FROM signups ORDER BY created_at DESC LIMIT 100')).all<Record<string, unknown>>()
  return c.json({
    ok: true,
    data: rows.results.map((r) => {
      const teammates = JSON.parse(String(r.teammates)) as string[]
      const clients = JSON.parse(String(r.mcp_clients)) as string[]
      const signup = {
        workspace: String(r.workspace), subdomain: String(r.subdomain), template: String(r.template), size: String(r.team_size),
        currency: String(r.currency), timezone: String(r.timezone), locale: r.locale === 'es' ? 'es' as const : 'en' as const,
        color: String(r.brand_color), name: String(r.owner_name), email: String(r.owner_email), teammates, agents: r.agents === 1,
        clients, notes: String(r.notes),
      }
      return { id: r.id, createdAt: r.created_at, status: r.status, notified: r.notified === 1, ...signup, provision: provisionCommands(signup) }
    }),
  })
})
app.patch('/admin/signups/:id', async (c) => {
  const body = await c.req.json<{ status?: string }>().catch(() => ({}))
  const status = (body as { status?: string }).status
  // Provisioning statuses belong to the saga; an operator can only decline or reopen a request.
  if (!status || !['requested', 'declined'].includes(status)) return c.json({ ok: false, error: 'status must be requested or declined; use /provision to start a workspace' }, 400)
  const result = await c.env.DB.prepare('UPDATE signups SET status = ? WHERE id = ?').bind(status, c.req.param('id')).run()
  return result.meta.changes ? c.json({ ok: true }) : c.json({ ok: false, error: 'not found' }, 404)
})

/** Starts the provisioning saga for a request. An operator approves each workspace; the public form never does. */
app.post('/admin/signups/:id/provision', async (c) => {
  const id = c.req.param('id')
  const body = await c.req.json<{ failAt?: ProvisionParams['failAt'] }>().catch(() => ({} as { failAt?: ProvisionParams['failAt'] }))
  const row = await c.env.DB.prepare('SELECT status FROM signups WHERE id = ?').bind(id).first<{ status: string }>()
  if (!row) return c.json({ ok: false, error: 'not found' }, 404)
  if (row.status !== 'requested') return c.json({ ok: false, error: `request is ${row.status}` }, 409)
  if (body.failAt && c.env.PROVISIONER === 'live') return c.json({ ok: false, error: 'rehearsals run only in dry-run mode' }, 400)
  const instance = await c.env.PROVISION.create({ params: { signupId: id, ...(body.failAt ? { failAt: body.failAt } : {}) } })
  return c.json({ ok: true, instanceId: instance.id, mode: c.env.PROVISIONER })
})

/** The saga's event log and the Workflow instance's own status, including the rollback outcome. */
app.get('/admin/signups/:id/saga', async (c) => {
  const id = c.req.param('id')
  const row = await c.env.DB.prepare('SELECT status, workflow_id FROM signups WHERE id = ?').bind(id).first<{ status: string; workflow_id: string | null }>()
  if (!row) return c.json({ ok: false, error: 'not found' }, 404)
  const events = await c.env.DB.prepare('SELECT at, step, kind, detail FROM saga_events WHERE signup_id = ? ORDER BY id').bind(id).all()
  const instance = row.workflow_id ? await (await c.env.PROVISION.get(row.workflow_id)).status().catch(() => null) : null
  return c.json({ ok: true, status: row.status, instance, events: events.results })
})

/** The provisioning runner reports back here. The body is signed with PROVISION_CALLBACK_SECRET. */
app.post('/internal/provision-callback', async (c) => {
  if (!c.env.PROVISION_CALLBACK_SECRET) return c.json({ ok: false, error: 'not configured' }, 503)
  const raw = await c.req.text()
  const signature = c.req.header('X-Kiiro-Signature') ?? ''
  if (!(await verifySignature(c.env.PROVISION_CALLBACK_SECRET, raw, signature))) return c.json({ ok: false, error: 'bad signature' }, 401)
  const body = JSON.parse(raw) as { instanceId?: string; ok?: boolean; error?: string; invitationUrl?: string }
  if (!body.instanceId) return c.json({ ok: false, error: 'instanceId is required' }, 400)
  try {
    const instance = await c.env.PROVISION.get(body.instanceId)
    await instance.sendEvent({ type: 'provisioned', payload: { ok: body.ok === true, error: body.error, invitationUrl: body.invitationUrl } })
  } catch {
    // Unknown, finished or failed instances cannot take the event; the runner should not retry.
    return c.json({ ok: false, error: 'no running provisioning instance with that id' }, 404)
  }
  return c.json({ ok: true })
})

app.notFound((c) => c.json({ ok: false, error: 'not found' }, 404))
app.onError((error, c) => {
  console.error('api error', String(error))
  return c.json({ ok: false, error: 'Something went wrong. Try again in a minute.' }, 500)
})

export default app
