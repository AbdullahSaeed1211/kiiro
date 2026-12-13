import { TEMPLATES, provisionCommands, type Signup } from './signup'

const esc = (s: string): string => s.replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' })[c]!)

/** Emails the operator a new request through Resend. Returns false when sending is not configured or fails. */
export async function notifyOperator(env: { RESEND_API_KEY?: string; NOTIFY_FROM: string; NOTIFY_TO: string }, id: string, f: Signup): Promise<boolean> {
  if (!env.RESEND_API_KEY) return false
  const host = `${f.subdomain}.withkiiro.com`
  const fields: [string, string][] = [
    ['Request', id],
    ['Workspace', f.workspace],
    ['Address', host],
    ['Business', `${TEMPLATES[f.template]} (${f.template})`],
    ['Team size', f.size],
    ['Currency · timezone · language', `${f.currency} · ${f.timezone} · ${f.locale}`],
    ['Brand colour', f.color.toUpperCase()],
    ['Owner', `${f.name} <${f.email}>`],
    ['Teammates', f.teammates.join(', ') || 'None yet'],
    ['Agents', f.agents ? f.clients.join(', ') || 'Yes' : 'Not now'],
    ['Notes', f.notes],
  ]
  const shown = fields.filter(([, v]) => v)
  const commands = provisionCommands(f)
  const rows = shown
    .map(([k, v]) => `<tr><td style="padding:12px 18px 12px 0;color:#8A8578;vertical-align:top;white-space:nowrap;font-size:11px;letter-spacing:1.5px;text-transform:uppercase">${esc(k)}</td><td style="padding:12px 0;color:#0A0A0A;font-size:15px;line-height:1.5">${esc(v)}</td></tr>`)
    .join("<tr><td colspan='2' style='padding:0;border-bottom:1px solid #F3EFE6'></td></tr>")
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.NOTIFY_FROM,
      to: [env.NOTIFY_TO],
      reply_to: f.email,
      subject: `New workspace request: ${f.workspace} (${host})`,
      text: `${shown.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nProvision:\n${commands}\n`,
      html: `<div style="background:#F3EFE6;padding:32px 16px;font-family:Georgia,'Times New Roman',serif"><div style="max-width:600px;margin:0 auto;background:#FFFEFB;border-radius:16px;overflow:hidden;border:1px solid #E5DFD0"><div style="background:#0A0A0A;padding:22px 28px"><span style="color:#FFE500;font-size:24px;font-weight:bold;letter-spacing:3px">KIIRO</span><span style="color:#F3EFE6;font-size:11px;letter-spacing:2px;text-transform:uppercase;display:block;margin-top:4px">New workspace request</span></div><div style="padding:10px 28px 6px"><table style="border-collapse:collapse;width:100%">${rows}</table></div><div style="padding:18px 28px 26px"><div style="color:#8A8578;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:8px">Provision</div><pre style="margin:0;padding:14px 16px;background:#0A0A0A;color:#F3EFE6;border-radius:10px;font-size:12px;line-height:1.6;white-space:pre-wrap;font-family:Menlo,monospace">${esc(commands)}</pre></div></div></div>`,
    }),
  })
  return res.ok
}
