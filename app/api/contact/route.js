import { Resend } from "resend";

// Runs as a server function (Node runtime). Reads secrets from env at request time.
export const runtime = "nodejs";

const FROM = process.env.CONTACT_FROM_EMAIL || "Kiiro <hello@resend.abdullahsaeed.me>";
const TO = process.env.CONTACT_TO_EMAIL || "abdullah.saeed1724@gmail.com";

const esc = (s = "") =>
  String(s).replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c]));

export async function POST(req) {
  let body;
  try {
    body = await req.json();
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

  if (!process.env.RESEND_API_KEY) {
    return Response.json(
      { ok: false, error: "Email is not configured on the server." },
      { status: 500 }
    );
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const subject = name
    ? `New audit request from ${name}`
    : `New audit request${url ? ` — ${url}` : ""}`;

  const rows = [
    ["Name", name],
    ["Email", email],
    ["Website", url],
    ["Message", msg],
    ["Source", source],
  ]
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 14px 6px 0;color:#7F7F7F;vertical-align:top">${k}</td><td style="padding:6px 0"><strong>${esc(v)}</strong></td></tr>`
    )
    .join("");

  try {
    const { error } = await resend.emails.send({
      from: FROM,
      to: [TO],
      replyTo: email || undefined,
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
      html: `<div style="font-family:system-ui,sans-serif;color:#0A0A0A">
        <h2 style="margin:0 0 12px">New lead — withkiiro.com</h2>
        <table style="border-collapse:collapse;font-size:14px">${rows}</table>
      </div>`,
    });

    if (error) {
      return Response.json({ ok: false, error: error.message || "Send failed." }, { status: 502 });
    }
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json({ ok: false, error: e.message || "Send failed." }, { status: 502 });
  }
}
