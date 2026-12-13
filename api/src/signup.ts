// Validation for hosted workspace requests. Mirrors the CRM's tenant schema and business templates.

export const TEMPLATES: Readonly<Record<string, string>> = {
  agency: 'Agency & services', blank: 'General business', accounting: 'Accounting', education: 'Education',
  health: 'Healthcare', 'home-inspection': 'Home inspection', legal: 'Legal', 'real-estate': 'Real estate', travel: 'Travel',
}
const SIZES = ['Just me', '2–5', '6–20', '21–50', '50+']
const CLIENTS = ['Claude', 'Codex', 'Cursor', 'Another MCP client']
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/
const SLUG = /^[a-z][a-z0-9-]{1,28}[a-z0-9]$/
const RESERVED = new Set(['app', 'www', 'mcp', 'api', 'admin', 'mail', 'in', 'notify', 'docs', 'status', 'kiiro', 'start', 'login'])

export type Signup = {
  workspace: string; subdomain: string; template: string; size: string; currency: string; timezone: string
  locale: 'en' | 'es'; color: string; name: string; email: string; teammates: string[]; agents: boolean
  clients: string[]; notes: string
}

const str = (v: unknown, max: number): string => (typeof v === 'string' ? v.trim().slice(0, max) : '')

/** Returns the cleaned request, or the first problem in words a person can act on. */
export function parseSignup(body: Record<string, unknown>): { ok: true; value: Signup } | { ok: false; error: string } {
  const f: Signup = {
    workspace: str(body.workspace, 80),
    subdomain: str(body.subdomain, 30).toLowerCase(),
    template: str(body.template, 40),
    size: str(body.size, 20),
    currency: str(body.currency, 3).toUpperCase(),
    timezone: str(body.timezone, 60),
    locale: body.locale === 'es' ? 'es' : 'en',
    color: str(body.color, 7),
    name: str(body.name, 80),
    email: str(body.email, 120).toLowerCase(),
    teammates: str(body.teammates, 1000).split(/[\s,;]+/).filter(Boolean).slice(0, 50),
    agents: body.agents === true,
    clients: Array.isArray(body.clients) ? body.clients.filter((c): c is string => CLIENTS.includes(c as string)) : [],
    notes: str(body.notes, 1000),
  }
  const fail = (error: string) => ({ ok: false as const, error })
  if (!f.workspace) return fail('Name your workspace.')
  if (!SLUG.test(f.subdomain)) return fail('Choose an address of 3–30 lowercase letters, numbers or dashes, starting with a letter.')
  if (RESERVED.has(f.subdomain)) return fail('That address is reserved. Try another.')
  if (!TEMPLATES[f.template]) return fail('Choose a business type.')
  if (!SIZES.includes(f.size)) return fail('Choose a team size.')
  if (!/^[A-Z]{3}$/.test(f.currency)) return fail('Choose a currency.')
  if (!/^(?:UTC|[A-Za-z_]+(?:\/[A-Za-z0-9_+-]+)+)$/.test(f.timezone)) return fail('Check the timezone.')
  if (!/^#[0-9a-f]{6}$/i.test(f.color)) return fail('Check the brand colour.')
  if (!f.name) return fail('Tell us who owns the workspace.')
  if (!EMAIL.test(f.email)) return fail("Check the owner's email.")
  const wrong = f.teammates.filter((e) => !EMAIL.test(e))
  if (wrong.length) return fail(`Check ${wrong.slice(0, 2).join(', ')}.`)
  return { ok: true, value: f }
}

const shq = (s: string): string => `'${s.replace(/'/g, `'\\''`)}'`

/** The operator commands that turn this request into a workspace, quoted for a POSIX shell. */
export function provisionCommands(f: Signup): string {
  return [
    'export KIIRO_TENANTS_DIR=.tenants',
    [
      `pnpm tenant:new ${f.subdomain}`, `--name ${shq(f.workspace)}`, `--owner-email ${shq(f.email)}`,
      `--owner-name ${shq(f.name)}`, `--template ${f.template}`, `--timezone ${shq(f.timezone)}`,
      `--currency ${f.currency}`, `--locale ${f.locale}`, `--host ${f.subdomain}.withkiiro.com`,
    ].join(' \\\n  '),
    `OPS_ALLOW_LIVE=1 pnpm tenant:provision ${f.subdomain} --execute`,
    `# after seeding: set brand_primary_hex to ${f.color.toUpperCase()}`,
    `# MCP: add "${f.subdomain}" to TENANTS and a CRM_${f.subdomain.toUpperCase().replaceAll('-', '_')} binding in ops-mcp/wrangler.kiiro.jsonc, then redeploy kiiro-mcp`,
  ].join('\n')
}
