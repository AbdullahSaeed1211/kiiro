// Cloudflare Pages Function — serves POST /api/contact.
// Port of app/api/contact/route.js (which can't ship with a static export).
// Calls the Resend REST API directly with fetch so no Node-only SDK is needed.

const FROM = "Kiiro <hello@resend.abdullahsaeed.me>";
const TO = "abdullah.saeed1724@gmail.com";

const esc = (s = "") =>
  String(s).replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c]));

export async function onRequestPost({ request, env }) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const name = (body.name || "").trim();
  const email = (body.email || "").trim();
  const url = (body.url || "").trim();
  const msg = (body.msg || "").trim();
  const source = (body.source || "website").trim();

  // The hero mini-form only sends a URL; the full forms require name + email.
  if (!email && !url) {
    return Response.json({ ok: false, error: "Tell us how to reach you." }, { status: 400 });
  }
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return Response.json({ ok: false, error: "That email doesn't look right." }, { status: 400 });
  }

  const apiKey = env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json(
      { ok: false, error: "Email is not configured on the server." },
      { status: 500 }
    );
  }

  const subject = name
    ? `New audit request from ${name}`
    : `New audit request${url ? ` — ${url}` : ""}`;

  const fields = [
    ["Name", name],
    ["Email", email],
    ["Website", url],
    ["Message", msg],
    ["Source", source],
  ].filter(([, v]) => v);

  const rows = fields
    .map(
      ([k, v]) => `<tr>
        <td style="padding:14px 20px 14px 0;color:#8A8578;vertical-align:top;white-space:nowrap;font-size:11px;letter-spacing:1.5px;text-transform:uppercase">${k}</td>
        <td style="padding:14px 0;color:#0A0A0A;font-size:15px;line-height:1.5">${esc(v)}</td>
      </tr>`
    )
    .join("<tr><td colspan='2' style='padding:0;border-bottom:1px solid #F3EFE6'></td></tr>");

  const payload = {
    from: env.CONTACT_FROM_EMAIL || FROM,
    to: [env.CONTACT_TO_EMAIL || TO],
    ...(email ? { reply_to: email } : {}),
    subject,
    text: [
      name && `Name: ${name}`,
      email && `Email: ${email}`,
      url && `Website: ${url}`,
      msg && `Message: ${msg}`,
      `Source: ${source}`,
    ]
      .filter(Boolean)
      .join("\n"),
    html: `<div style="background:#F3EFE6;padding:32px 16px;font-family:Georgia,'Times New Roman',serif">
      <div style="max-width:560px;margin:0 auto;background:#FFFEFB;border-radius:16px;overflow:hidden;border:1px solid #E5DFD0">
        <div style="background:#0A0A0A;padding:22px 28px">
          <span style="color:#FFE500;font-size:24px;font-weight:bold;letter-spacing:3px">KIIRO</span>
          <span style="color:#F3EFE6;font-size:11px;letter-spacing:2px;text-transform:uppercase;display:block;margin-top:4px">New lead — withkiiro.com</span>
        </div>
        <div style="padding:10px 28px 6px">
          <table style="border-collapse:collapse;width:100%">${rows}</table>
        </div>
        <div style="padding:20px 28px;background:#F3EFE6;font-size:11px;color:#8A8578;letter-spacing:1px">
          Sent via the contact form on withkiiro.com · Kiiro Studio
        </div>
      </div>
    </div>`,
  };

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const detail = await res.text();
      return Response.json({ ok: false, error: detail || "Send failed." }, { status: 502 });
    }
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json({ ok: false, error: e.message || "Send failed." }, { status: 502 });
  }
}
