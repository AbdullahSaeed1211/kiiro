// The steps that need the CLI (generate config, migrate with Payload, deploy the OpenNext build,
// seed, set the brand colour) run in a GitHub Actions job in the private tenants repository.
// The job reports back to POST /internal/provision-callback, which forwards the result to the
// waiting Workflow instance as a `provisioned` event.

export type RunnerEnv = { GITHUB_TOKEN?: string; GITHUB_REPO: string; PROVISIONER: string }

export type RunnerJob = {
  signupId: string; instanceId: string; slug: string; workspace: string; ownerName: string; ownerEmail: string
  template: string; timezone: string; currency: string; locale: string; brandColor: string; d1Id: string
}

/** Starts the provisioning job. A 422 from GitHub means the payload is wrong, which retrying will not fix. */
export async function dispatchProvisionJob(env: RunnerEnv, job: RunnerJob): Promise<{ permanentFailure?: string }> {
  if (env.PROVISIONER !== 'live') return {}
  if (!env.GITHUB_TOKEN) return { permanentFailure: 'GITHUB_TOKEN is not set' }
  const res = await fetch(`https://api.github.com/repos/${env.GITHUB_REPO}/dispatches`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.GITHUB_TOKEN}`,
      Accept: 'application/vnd.github+json',
      'User-Agent': 'kiiro-api',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ event_type: 'provision-workspace', client_payload: job }),
  })
  if (res.status === 204) return {}
  if (res.status === 401 || res.status === 403 || res.status === 404 || res.status === 422) return { permanentFailure: `GitHub refused the dispatch (${res.status})` }
  throw new Error(`GitHub dispatch failed (${res.status})`)
}

/** HMAC-SHA256 of the raw callback body, hex encoded, compared in constant time. */
export async function verifySignature(secret: string, body: string, signature: string): Promise<boolean> {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const mac = new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(body)))
  const expected = new TextEncoder().encode([...mac].map((b) => b.toString(16).padStart(2, '0')).join(''))
  const given = new TextEncoder().encode(signature.replace(/^sha256=/, ''))
  if (given.byteLength !== expected.byteLength) return false
  return crypto.subtle.timingSafeEqual(given, expected)
}
