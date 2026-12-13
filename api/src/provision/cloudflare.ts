// The Cloudflare resources a workspace owns. Every create is idempotent (an existing resource with
// the same name is reused) and every delete treats "already gone" as success, so the saga can retry
// any step or compensation safely.

export type CloudflareEnv = { CF_ACCOUNT_ID: string; CF_API_TOKEN?: string; PROVISIONER: string }

const API = 'https://api.cloudflare.com/client/v4'

export class ProvisionError extends Error {
  constructor(message: string, readonly permanent: boolean) { super(message) }
}

async function call<T>(env: CloudflareEnv, method: string, path: string, body?: unknown): Promise<{ status: number; result: T | null }> {
  if (!env.CF_API_TOKEN) throw new ProvisionError('CF_API_TOKEN is not set', true)
  const res = await fetch(`${API}/accounts/${env.CF_ACCOUNT_ID}${path}`, {
    method,
    headers: { Authorization: `Bearer ${env.CF_API_TOKEN}`, 'Content-Type': 'application/json' },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  })
  const json = (await res.json().catch(() => ({}))) as { result?: T; errors?: { message: string }[] }
  if (res.status === 401 || res.status === 403) throw new ProvisionError(`Cloudflare refused ${method} ${path}: check the token's permissions`, true)
  if (res.status >= 500 || res.status === 429) throw new ProvisionError(`Cloudflare ${res.status} on ${method} ${path}`, false)
  return { status: res.status, result: json.result ?? null }
}

const dryRun = (env: CloudflareEnv) => env.PROVISIONER !== 'live'

/** Creates the workspace's D1 database, or returns the existing one with that name. */
export async function ensureDatabase(env: CloudflareEnv, name: string): Promise<string> {
  if (dryRun(env)) return `dry-run-d1-${name}`
  const existing = await call<{ uuid: string; name: string }[]>(env, 'GET', `/d1/database?name=${encodeURIComponent(name)}`)
  const found = existing.result?.find((d) => d.name === name)
  if (found) return found.uuid
  const created = await call<{ uuid: string }>(env, 'POST', '/d1/database', { name })
  if (!created.result?.uuid) throw new ProvisionError(`could not create D1 database ${name} (${created.status})`, created.status < 500)
  return created.result.uuid
}

export async function deleteDatabase(env: CloudflareEnv, id: string): Promise<void> {
  if (dryRun(env)) return
  const res = await call(env, 'DELETE', `/d1/database/${id}`)
  if (res.status >= 400 && res.status !== 404) throw new ProvisionError(`could not delete D1 database ${id} (${res.status})`, false)
}

/** Creates the workspace's R2 bucket; an existing bucket with that name is reused. */
export async function ensureBucket(env: CloudflareEnv, name: string): Promise<void> {
  if (dryRun(env)) return
  const res = await call(env, 'POST', '/r2/buckets', { name })
  if (res.status === 409 || res.status < 300) return
  throw new ProvisionError(`could not create R2 bucket ${name} (${res.status})`, res.status < 500)
}

export async function deleteBucket(env: CloudflareEnv, name: string): Promise<void> {
  if (dryRun(env)) return
  const res = await call(env, 'DELETE', `/r2/buckets/${name}`)
  if (res.status >= 400 && res.status !== 404) throw new ProvisionError(`could not delete R2 bucket ${name} (${res.status})`, false)
}

/** Removes the workspace Worker, its secrets and its custom domain. */
export async function deleteWorker(env: CloudflareEnv, name: string): Promise<void> {
  if (dryRun(env)) return
  const res = await call(env, 'DELETE', `/workers/scripts/${name}?force=true`)
  if (res.status >= 400 && res.status !== 404) throw new ProvisionError(`could not delete Worker ${name} (${res.status})`, false)
}
