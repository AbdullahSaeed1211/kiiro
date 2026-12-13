// The owner invitation email. The link is a one-time credential, so it is sent and never stored or logged.

const esc = (s: string): string => s.replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' })[c]!)

export async function sendOwnerInvitation(
  env: { RESEND_API_KEY?: string; NOTIFY_FROM: string; NOTIFY_TO: string },
  signup: { workspace: string; subdomain: string; owner_name: string; owner_email: string },
  invitationUrl: string,
): Promise<void> {
  if (!env.RESEND_API_KEY) throw new Error('RESEND_API_KEY is not set')
  const host = `${signup.subdomain}.withkiiro.com`
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.NOTIFY_FROM,
      to: [signup.owner_email],
      bcc: [env.NOTIFY_TO],
      subject: `Your Kiiro workspace is ready: ${host}`,
      text: `Hi ${signup.owner_name},\n\n${signup.workspace} is ready at https://${host}.\n\nOpen this link to choose your password. It works once:\n${invitationUrl}\n\nConnect an AI agent: add https://mcp.withkiiro.com/t/${signup.subdomain}/mcp to your MCP client and sign in once.\n\nKiiro`,
      html: `<div style="font-family:Inter,Arial,sans-serif;max-width:520px;margin:0 auto;padding:24px;color:#0A0A0A"><div style="font-size:22px;font-weight:800;letter-spacing:3px">KIIRO</div><h1 style="font-size:22px;margin:24px 0 8px">${esc(signup.workspace)} is ready</h1><p style="color:#555;line-height:1.6">Hi ${esc(signup.owner_name)}, your workspace is live at <strong>${esc(host)}</strong>. Choose your password to get started. The link works once.</p><p style="margin:24px 0"><a href="${esc(invitationUrl)}" style="background:#0A0A0A;color:#fff;padding:14px 22px;border-radius:999px;text-decoration:none;font-weight:700">Open your workspace</a></p><p style="color:#555;line-height:1.6;font-size:14px">Connect an AI agent: add <code>https://mcp.withkiiro.com/t/${esc(signup.subdomain)}/mcp</code> to Claude, Codex or any MCP client and sign in once.</p></div>`,
    }),
  })
  if (!res.ok) throw new Error(`Resend ${res.status}`)
}
