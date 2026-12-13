"use client";
import React from "react";
// Kiiro onboarding: split screen. The left panel is art direction that changes with each step;
// the right panel is the form. Hosted requests post to the Hono API at api.withkiiro.com.

const { useState, useEffect } = React;

const INK = "#0A0A0A", NYEL = "#FFE500";
const DISPLAY = "var(--neo-display)";
const COND = "var(--neo-cond)";
const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";
const CRM_REPO = "https://github.com/AbdullahSaeed1211/kiiro-crm";
const MCP_REPO = "https://github.com/AbdullahSaeed1211/ops-mcp";
const RUNBOOK = CRM_REPO + "/blob/main/docs/runbooks/provision-tenant.md";
const APP_LOGIN = "https://app.withkiiro.com/login";
const SIGNUP_URL = "https://api.withkiiro.com/signup";
const STORE = "kiiro-onboarding-v2";

// Matches the CRM's business templates (packages/templates TEMPLATE_KEYS) and tenant schema.
const BUSINESS = [
  ["agency", "Agency & services"], ["blank", "General business"], ["accounting", "Accounting"], ["education", "Education"],
  ["health", "Healthcare"], ["home-inspection", "Home inspection"], ["legal", "Legal"], ["real-estate", "Real estate"], ["travel", "Travel"],
];
const SIZES = ["Just me", "2–5", "6–20", "21–50", "50+"];
const CURRENCIES = ["USD", "EUR", "GBP", "INR", "AED", "SAR", "CAD", "AUD", "SGD"];
const SWATCHES = [["Ink", "#111111"], ["Royal", "#2747D9"], ["Forest", "#1F7A4D"], ["Plum", "#6B2FA3"], ["Ocean", "#0E7490"], ["Crimson", "#B42335"]];
const CLIENTS = ["Claude", "Codex", "Cursor", "Another MCP client"];
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const SLUG = /^[a-z][a-z0-9-]{1,28}[a-z0-9]$/;
const slugify = (v) => v.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 30);

// One entry per screen: the left panel's art and words, the right panel's title.
const HOSTED = [
  { key: "path", img: "/imagery/neo-classical-field.webp", kicker: "Welcome to Kiiro", line: <>Your team and<br />your <span style={{ color: NYEL }}>agents</span>,<br />one CRM.</>, sub: "Every workspace gets its own Worker, database and file bucket. Nothing is shared.", title: "How do you want to run Kiiro?", nav: "Start" },
  { key: "workspace", img: "/imagery/neo-villa.webp", kicker: "Step 1 of 5", line: <>Every team<br />needs a <span style={{ color: NYEL }}>home.</span></>, sub: "Your address is where your team and your agents sign in.", title: "Name your workspace", nav: "Workspace" },
  { key: "business", img: "/imagery/neo-bridge.webp", kicker: "Step 2 of 5", line: <>Built for<br />the way you <span style={{ color: NYEL }}>work.</span></>, sub: "Pick your business type and Kiiro lays out the pipelines, fields and wording to match.", title: "Tell us about the business", nav: "Business" },
  { key: "brand", img: "/imagery/neo-hand-light.webp", kicker: "Step 3 of 5", line: <>Make it<br /><span style={{ color: NYEL }}>yours.</span></>, sub: "Your colour runs through buttons, highlights and the sign-in page.", title: "Choose your colours", nav: "Brand" },
  { key: "team", img: "/imagery/neo-figure-hill.webp", kicker: "Step 4 of 5", line: <>People and agents,<br /><span style={{ color: NYEL }}>one queue.</span></>, sub: "Agents get their own member accounts, so every action they take is on the record.", title: "Who's on the team?", nav: "Team" },
  { key: "review", img: "/imagery/neo-golden-dune.webp", kicker: "Step 5 of 5", line: <>Almost<br /><span style={{ color: NYEL }}>there.</span></>, sub: "Check the details. You can change most of them later in Settings.", title: "Check and send", nav: "Review" },
];
const DONE = { img: "/imagery/neo-ruins-launch.webp", kicker: "Request received", line: <>Your workspace<br />is on its <span style={{ color: NYEL }}>way.</span></>, sub: "We'll email the owner invitation as soon as it's ready." };
const SELF = { img: "/imagery/neo-night-dune.webp", kicker: "Self-host · MIT", line: <>Run it on<br />your own <span style={{ color: NYEL }}>Cloudflare.</span></>, sub: "The same commands we use to run hosted workspaces." };
const ALL_IMAGES = [...HOSTED.map((h) => h.img), DONE.img, SELF.img].filter((v, i, a) => a.indexOf(v) === i);

function initial() {
  let tz = "UTC";
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"; } catch {}
  return { workspace: "", subdomain: "", template: "agency", size: SIZES[1], currency: "USD", timezone: tz, locale: "en",
    color: "#111111", name: "", email: "", teammates: "", agents: true, clients: ["Claude"], notes: "", website: "" };
}
function problems(f, step) {
  const p = {};
  if (step === 1) {
    if (!f.workspace.trim()) p.workspace = "Name your workspace.";
    if (!SLUG.test(f.subdomain)) p.subdomain = "Use 3–30 lowercase letters, numbers or dashes, starting with a letter.";
  }
  if (step === 3 && !/^#[0-9a-f]{6}$/i.test(f.color)) p.color = "Pick a colour or enter a hex value like #111111.";
  if (step === 4) {
    if (!f.name.trim()) p.name = "Tell us who owns the workspace.";
    if (!EMAIL.test(f.email.trim())) p.email = "Enter the owner's email.";
    const bad = f.teammates.split(/[\s,;]+/).filter(Boolean).filter((e) => !EMAIL.test(e));
    if (bad.length) p.teammates = `Check ${bad.slice(0, 2).join(", ")}.`;
  }
  return p;
}

/* ---------- small parts ---------- */
function Field({ label, hint, error, children }) {
  return (
    <label style={{ display: "grid", gap: 7 }}>
      <span style={{ fontSize: 13, fontWeight: 700 }}>{label}</span>
      {children}
      {error ? <span role="alert" style={{ fontSize: 12.5, color: "#B42318" }}>{error}</span>
        : hint && <span style={{ fontSize: 12.5, color: "rgba(0,0,0,.55)" }}>{hint}</span>}
    </label>
  );
}
const INPUT = { width: "100%", height: 48, borderRadius: 12, border: "1px solid rgba(0,0,0,.18)", background: "#fff", color: INK, padding: "0 16px", fontFamily: "var(--neo-body)", fontSize: 15, outline: "none" };
function Choice({ active, onClick, children }) {
  return <button type="button" onClick={onClick} className="neo-choice" data-active={active}>{children}</button>;
}

/** A miniature of the workspace so people see their colour before they commit to it. */
function Preview({ f }) {
  const label = BUSINESS.find(([k]) => k === f.template)?.[1] ?? "";
  return (
    <div style={{ borderRadius: 16, overflow: "hidden", border: "1px solid rgba(0,0,0,.12)", background: "#FBFAF8", display: "grid", gridTemplateColumns: "140px 1fr", minHeight: 190, fontSize: 12 }}>
      <div style={{ background: "#F2F0EC", padding: 12, display: "grid", alignContent: "start", gap: 8, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7, fontWeight: 700, minWidth: 0 }}>
          <span style={{ width: 20, height: 20, flexShrink: 0, borderRadius: 6, background: f.color, color: "#fff", display: "grid", placeContent: "center", fontSize: 11 }}>{(f.workspace || "K").trim().charAt(0).toUpperCase()}</span>
          <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.workspace || "Your workspace"}</span>
        </div>
        {["Today", "Tasks", "Leads", "Deals"].map((x, n) => (
          <span key={x} style={{ padding: "5px 8px", borderRadius: 6, background: n === 2 ? "rgba(0,0,0,.07)" : "transparent", color: "rgba(0,0,0,.75)" }}>{x}</span>
        ))}
      </div>
      <div style={{ padding: 14, display: "grid", alignContent: "start", gap: 10, minWidth: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
          <span style={{ fontWeight: 700, fontSize: 14 }}>Leads</span>
          <span style={{ background: f.color, color: "#fff", borderRadius: 7, padding: "5px 10px", fontWeight: 600, whiteSpace: "nowrap" }}>Create lead</span>
        </div>
        <div style={{ display: "flex", gap: 12, borderBottom: "1px solid rgba(0,0,0,.08)" }}>
          {["Table", "Board"].map((x, n) => <span key={x} style={{ paddingBottom: 6, borderBottom: n ? "none" : `2px solid ${f.color}` }}>{x}</span>)}
        </div>
        {["New enquiry from a referral", "Follow up on proposal"].map((x) => (
          <div key={x} style={{ background: "#fff", border: "1px solid rgba(0,0,0,.08)", borderRadius: 8, padding: "8px 10px" }}>{x}<div style={{ color: "rgba(0,0,0,.5)", marginTop: 2 }}>{label}</div></div>
        ))}
      </div>
    </div>
  );
}

/* ---------- left: art panel ---------- */
function Art({ screen, step, showProgress, onJump }) {
  return (
    <aside className="neo-onb-art neo-halftone neo-grain">
      {/* Every image stays mounted so changing step cross-fades without a reload flash. */}
      {ALL_IMAGES.map((src) => <img key={src} src={src} alt="" className="neo-onb-img" data-active={src === screen.img} />)}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,.15) 35%, rgba(0,0,0,.55) 70%, rgba(0,0,0,.9) 100%)" }} />
      <div className="neo-onb-art-inner">
        <a href="/" style={{ fontFamily: DISPLAY, fontSize: 22, color: "#fff", textDecoration: "none", lineHeight: 1 }}>KIIRO</a>
        <div key={screen.kicker} className="neo-caption-in">
          <div style={{ fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: ".26em", color: "rgba(255,255,255,.7)", marginBottom: 16 }}>{screen.kicker}</div>
          <h1 className="neo-onb-line">{screen.line}</h1>
          <p className="neo-onb-sub">{screen.sub}</p>
          {showProgress && (
            <ol className="neo-onb-progress" aria-label="Progress">
              {HOSTED.slice(1).map((h, n) => {
                const k = n + 1;
                const state = k < step ? "done" : k === step ? "now" : "next";
                return (
                  <li key={h.key}>
                    <button type="button" disabled={k >= step} onClick={() => onJump(k)} data-state={state} aria-current={state === "now" ? "step" : undefined}>
                      <span className="dot">{state === "done" ? "✓" : k}</span>{h.nav}
                    </button>
                  </li>
                );
              })}
            </ol>
          )}
        </div>
      </div>
    </aside>
  );
}

/* ---------- right: the flow ---------- */
export default function Start() {
  const [f, setF] = useState(initial);
  const [step, setStep] = useState(0);
  const [mode, setMode] = useState("hosted"); // hosted | self
  const [dir, setDir] = useState(1);
  const [touchedSlug, setTouchedSlug] = useState(false);
  const [errors, setErrors] = useState({});
  const [state, setState] = useState({ status: "idle", error: "" });

  // Keep progress across reloads; cleared once the request is sent.
  useEffect(() => {
    try {
      if (location.hash === "#self-host") { setMode("self"); setStep(1); return; }
      const saved = JSON.parse(localStorage.getItem(STORE) || "null");
      if (saved?.f) { setF((s) => ({ ...s, ...saved.f, website: "" })); setStep(Math.min(saved.step ?? 0, 5)); setTouchedSlug(Boolean(saved.f.subdomain)); }
    } catch {}
  }, []);
  useEffect(() => {
    if (state.status === "sent" || mode !== "hosted") return;
    try { localStorage.setItem(STORE, JSON.stringify({ f: { ...f, website: "" }, step })); } catch {}
  }, [f, step, mode, state.status]);

  const update = (k, v) => setF((s) => {
    const next = { ...s, [k]: v };
    if (k === "workspace" && !touchedSlug) next.subdomain = slugify(v);
    return next;
  });
  const bind = (k) => ({ value: f[k], onChange: (e) => update(k, e.target.value) });
  const go = (to) => {
    if (to > step && mode === "hosted") {
      const p = problems(f, step);
      setErrors(p);
      if (Object.keys(p).length) return;
    }
    setDir(to > step ? 1 : -1);
    setErrors({});
    setStep(to);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const submit = async () => {
    for (const s of [1, 3, 4]) {
      const p = problems(f, s);
      if (Object.keys(p).length) { setErrors(p); setStep(s); return; }
    }
    setState({ status: "sending", error: "" });
    try {
      const res = await fetch(SIGNUP_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || !body.ok) throw new Error(body.error || "Something went wrong. Try again.");
      try { localStorage.removeItem(STORE); } catch {}
      setState({ status: "sent", error: "" });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setState({ status: "idle", error: err.message });
    }
  };

  const business = BUSINESS.find(([k]) => k === f.template)?.[1];
  const teammates = f.teammates.split(/[\s,;]+/).filter(Boolean);
  const sent = state.status === "sent";
  const selfHost = mode === "self" && step > 0;
  const screen = sent ? DONE : selfHost ? SELF : HOSTED[step];
  const hostedFlow = !sent && !selfHost && step > 0;

  const panels = [
    // 0 — choose a path
    <div key="path" style={{ display: "grid", gap: 12 }}>
      {[["hosted", "Use our CRM", "We run your workspace at your-name.withkiiro.com. Setting it up takes about two minutes.", "Recommended"],
        ["self", "Self-host it", "Run the open-source CRM and MCP gateway on your own Cloudflare account.", "MIT licence"]].map(([m, h, d, tag]) => (
        <button key={m} type="button" className="neo-path-card" data-active={mode === m} aria-pressed={mode === m} onClick={() => setMode(m)}>
          <span className="radio" aria-hidden />
          <span style={{ display: "grid", gap: 4, textAlign: "left" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 700, fontSize: 16, flexWrap: "wrap" }}>{h}<span className="tag">{tag}</span></span>
            <span style={{ fontSize: 14, lineHeight: 1.5, color: "rgba(0,0,0,.62)" }}>{d}</span>
          </span>
        </button>
      ))}
    </div>,
    // 1 — workspace
    <div key="workspace" style={{ display: "grid", gap: 18 }}>
      <Field label="Workspace name" error={errors.workspace}>
        <input autoFocus maxLength={80} {...bind("workspace")} placeholder="Northwind Studio" style={INPUT} />
      </Field>
      <Field label="Address" error={errors.subdomain} hint="Pick something your team will recognise.">
        <div style={{ display: "flex", alignItems: "center", border: "1px solid rgba(0,0,0,.18)", borderRadius: 12, overflow: "hidden", background: "#fff" }}>
          <input maxLength={30} value={f.subdomain} onChange={(e) => { setTouchedSlug(true); update("subdomain", slugify(e.target.value)); }}
            placeholder="northwind" style={{ ...INPUT, border: "none", borderRadius: 0, flex: 1, minWidth: 0 }} />
          <span style={{ padding: "0 16px", color: "rgba(0,0,0,.55)", fontSize: 15, whiteSpace: "nowrap" }}>.withkiiro.com</span>
        </div>
      </Field>
    </div>,
    // 2 — business
    <div key="business" style={{ display: "grid", gap: 18 }}>
      <Field label="Business type" hint="You can change it in the setup wizard.">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 8 }}>
          {BUSINESS.map(([k, l]) => <Choice key={k} active={f.template === k} onClick={() => update("template", k)}>{l}</Choice>)}
        </div>
      </Field>
      <Field label="Team size">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {SIZES.map((s) => <Choice key={s} active={f.size === s} onClick={() => update("size", s)}>{s}</Choice>)}
        </div>
      </Field>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <Field label="Currency"><select {...bind("currency")} style={INPUT}>{CURRENCIES.map((c) => <option key={c}>{c}</option>)}</select></Field>
        <Field label="Language"><select {...bind("locale")} style={INPUT}><option value="en">English</option><option value="es">Español</option></select></Field>
      </div>
      <Field label="Timezone"><input maxLength={60} {...bind("timezone")} style={INPUT} /></Field>
    </div>,
    // 3 — brand
    <div key="brand" style={{ display: "grid", gap: 18 }}>
      <Field label="Brand colour" error={errors.color}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
          {SWATCHES.map(([n, hex]) => (
            <button key={hex} type="button" title={n} aria-label={n} aria-pressed={f.color.toLowerCase() === hex.toLowerCase()} onClick={() => update("color", hex)} className="neo-swatch"
              data-active={f.color.toLowerCase() === hex.toLowerCase()} style={{ background: hex }} />
          ))}
          <input aria-label="Custom colour" type="color" value={/^#[0-9a-f]{6}$/i.test(f.color) ? f.color : "#111111"} onChange={(e) => update("color", e.target.value)}
            style={{ width: 40, height: 40, border: "1px solid rgba(0,0,0,.18)", borderRadius: 10, padding: 2, background: "#fff", cursor: "pointer" }} />
          <input aria-label="Hex value" maxLength={7} {...bind("color")} style={{ ...INPUT, width: 116, height: 40, fontFamily: MONO, fontSize: 14 }} />
        </div>
      </Field>
      <Preview f={f} />
    </div>,
    // 4 — team
    <div key="team" style={{ display: "grid", gap: 18 }}>
      <Field label="Your name" error={errors.name}><input autoFocus maxLength={80} autoComplete="name" {...bind("name")} style={INPUT} /></Field>
      <Field label="Work email" error={errors.email} hint="The owner invitation goes here."><input type="email" maxLength={120} autoComplete="email" {...bind("email")} style={INPUT} /></Field>
      <Field label="Invite teammates (optional)" error={errors.teammates} hint="Email addresses, separated by commas.">
        <textarea rows={2} maxLength={1000} {...bind("teammates")} placeholder="sam@northwind.com, priya@northwind.com" style={{ ...INPUT, height: "auto", padding: "12px 16px", resize: "vertical", lineHeight: 1.5 }} />
      </Field>
      <label style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 14.5, fontWeight: 600 }}>
        <input type="checkbox" checked={f.agents} onChange={(e) => update("agents", e.target.checked)} style={{ width: 18, height: 18, accentColor: INK }} />
        We'll connect AI agents over MCP
      </label>
      {f.agents && (
        <div className="neo-caption-in" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {CLIENTS.map((c) => {
            const on = f.clients.includes(c);
            return <Choice key={c} active={on} onClick={() => update("clients", on ? f.clients.filter((x) => x !== c) : [...f.clients, c])}>{c}</Choice>;
          })}
        </div>
      )}
      <Field label="Anything we should know? (optional)">
        <textarea rows={2} maxLength={1000} {...bind("notes")} placeholder="The tools you're moving from, data to import…" style={{ ...INPUT, height: "auto", padding: "12px 16px", resize: "vertical", lineHeight: 1.5 }} />
      </Field>
    </div>,
    // 5 — review
    <div key="review" style={{ display: "grid" }}>
      {[
        ["Workspace", `${f.workspace} · ${f.subdomain}.withkiiro.com`, 1],
        ["Business", `${business} · ${f.size}`, 2],
        ["Region", `${f.currency} · ${f.timezone} · ${f.locale === "es" ? "Español" : "English"}`, 2],
        ["Brand", f.color.toUpperCase(), 3],
        ["Owner", `${f.name} · ${f.email}`, 4],
        ["Teammates", teammates.length ? teammates.join(", ") : "None yet", 4],
        ["Agents", f.agents ? (f.clients.length ? f.clients.join(", ") : "Yes") : "Not now", 4],
      ].map(([k, v, s]) => (
        <div key={k} style={{ display: "grid", gridTemplateColumns: "96px 1fr auto", gap: 12, alignItems: "center", padding: "13px 0", borderTop: "1px solid rgba(0,0,0,.1)", fontSize: 14.5 }}>
          <span style={{ color: "rgba(0,0,0,.55)" }}>{k}</span>
          <span style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0, wordBreak: "break-word" }}>
            {k === "Brand" && <span style={{ width: 16, height: 16, borderRadius: 5, background: f.color, flexShrink: 0 }} />}{v}
          </span>
          <button type="button" onClick={() => go(s)} style={{ background: "none", border: "none", textDecoration: "underline", cursor: "pointer", fontSize: 13, color: INK }}>Edit</button>
        </div>
      ))}
      <p style={{ margin: "14px 0 0", fontSize: 13, color: "rgba(0,0,0,.55)", lineHeight: 1.55 }}>
        We use these details only to set up your workspace and contact you about it.
      </p>
    </div>,
  ];

  const selfSteps = [
    ["Clone and install", `git clone ${CRM_REPO}.git\ncd kiiro-crm && pnpm install`],
    ["Describe your workspace", `export KIIRO_TENANTS_DIR=../my-tenants\npnpm tenant:new acme --name "Acme" \\\n  --owner-email you@acme.com \\\n  --owner-name "You" --host crm.acme.com`],
    ["Build once", `pnpm gen:wrangler\npnpm --filter web exec opennextjs-cloudflare build`],
    ["Provision", `export CLOUDFLARE_API_TOKEN=… CLOUDFLARE_ACCOUNT_ID=…\nexport TURNSTILE_SECRET_ACME=…\nOPS_ALLOW_LIVE=1 pnpm tenant:provision acme --execute`],
    ["Connect agents", `git clone ${MCP_REPO}.git`],
  ];

  let body;
  if (sent) {
    body = (
      <div className="neo-caption-in">
        <span style={{ display: "inline-grid", placeContent: "center", width: 56, height: 56, borderRadius: 999, background: INK, color: NYEL, fontSize: 24 }}>✓</span>
        <h2 className="neo-onb-title" style={{ marginTop: 18 }}>Request received</h2>
        <p style={{ margin: "0 0 22px", fontSize: 15.5, lineHeight: 1.6, color: "rgba(0,0,0,.7)" }}>
          We're setting up <strong>{f.subdomain}.withkiiro.com</strong>. The owner invitation goes to <strong>{f.email}</strong> when it's ready.
        </p>
        <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid" }}>
          {[["Open your invitation", "Choose a password. The link works once."],
            ["Finish the setup wizard", `Confirm ${business} and your pipelines appear.`],
            [teammates.length ? `Invite ${teammates.length === 1 ? "your teammate" : `your ${teammates.length} teammates`}` : "Invite your team", "From Settings → Members."],
            ...(f.agents ? [["Connect your agent", `Your MCP address comes with the invitation. Add it to ${f.clients[0] || "your MCP client"} and sign in once.`]] : [])].map(([h, d], n) => (
            <li key={h} style={{ display: "grid", gridTemplateColumns: "36px 1fr", gap: 10, padding: "13px 0", borderTop: "1px solid rgba(0,0,0,.1)" }}>
              <span style={{ fontFamily: COND, fontSize: 19 }}>{String(n + 1).padStart(2, "0")}</span>
              <span><strong style={{ fontSize: 15 }}>{h}</strong><span style={{ display: "block", color: "rgba(0,0,0,.6)", fontSize: 14, marginTop: 3 }}>{d}</span></span>
            </li>
          ))}
        </ol>
        <a href="/" className="neo-btn neo-btn-dark" style={{ marginTop: 26, fontSize: 14, padding: "12px 22px" }}>Back to Kiiro</a>
      </div>
    );
  } else if (selfHost) {
    body = (
      <div key="self" className="neo-step-in">
        <h2 className="neo-onb-title">Self-host Kiiro</h2>
        <p style={{ margin: "0 0 20px", fontSize: 15, lineHeight: 1.6, color: "rgba(0,0,0,.65)" }}>
          You need Node.js 22, pnpm 10 and a Cloudflare account. The <a href={RUNBOOK} style={{ color: INK }}>provisioning runbook</a> covers reruns and recovery.
        </p>
        <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 16 }}>
          {selfSteps.map(([h, code], n) => (
            <li key={h}>
              <div style={{ display: "flex", gap: 10, alignItems: "baseline", fontWeight: 700, fontSize: 14.5, marginBottom: 8 }}>
                <span style={{ fontFamily: COND, fontSize: 17, fontWeight: 400 }}>{String(n + 1).padStart(2, "0")}</span>{h}
              </div>
              <pre style={{ margin: 0, padding: "12px 14px", borderRadius: 12, background: INK, fontFamily: MONO, fontSize: 12.5, lineHeight: 1.65, color: "#E8E8E8", overflowX: "auto", whiteSpace: "pre" }}>{code}</pre>
            </li>
          ))}
        </ol>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 26, gap: 12, flexWrap: "wrap" }}>
          <button type="button" onClick={() => go(0)} className="neo-btn neo-btn-ghost" style={{ fontSize: 14, padding: "12px 20px" }}>← Back</button>
          <a href={CRM_REPO} className="neo-btn neo-btn-dark" style={{ fontSize: 14, padding: "12px 22px" }}>Open the repository →</a>
        </div>
      </div>
    );
  } else {
    body = (
      <form onSubmit={(e) => { e.preventDefault(); if (step === 0) { go(1); return; } step < 5 ? go(step + 1) : submit(); }} noValidate>
        <div key={step} className={dir > 0 ? "neo-step-in" : "neo-step-back"}>
          <h2 className="neo-onb-title">{HOSTED[step].title}</h2>
          {panels[step]}
        </div>
        {/* Honeypot: people never see this field; bots fill it. */}
        <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={(e) => update("website", e.target.value)}
          style={{ position: "absolute", left: "-10000px", width: 1, height: 1, opacity: 0 }} />
        {state.error && <p role="alert" style={{ margin: "18px 0 0", color: "#B42318", fontSize: 14 }}>{state.error}</p>}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 30, gap: 12 }}>
          {step > 0
            ? <button type="button" onClick={() => go(step - 1)} className="neo-btn neo-btn-ghost" style={{ fontSize: 14, padding: "12px 20px" }}>← Back</button>
            : <span />}
          <button type="submit" disabled={state.status === "sending"} className="neo-btn neo-btn-dark" style={{ fontSize: 15, padding: "14px 26px", border: "none", cursor: "pointer" }}>
            {step < 5 ? "Continue →" : state.status === "sending" ? "Sending…" : "Create my workspace →"}
          </button>
        </div>
      </form>
    );
  }

  return (
    <div className="neo-onb">
      <Art screen={screen} step={step} showProgress={hostedFlow} onJump={go} />
      <main className="neo-onb-main">
        <header className="neo-onb-top">
          <a href="/" className="neo-onb-back">← Back to Kiiro</a>
          <span style={{ fontSize: 14, color: "rgba(0,0,0,.6)" }}>Have a workspace? <a href={APP_LOGIN} style={{ color: INK, fontWeight: 700 }}>Sign in</a></span>
        </header>
        <div className="neo-onb-form">
          {hostedFlow && <div className="neo-onb-bar" aria-hidden><span style={{ transform: `scaleX(${step / 5})` }} /></div>}
          {body}
        </div>
        <footer style={{ padding: "0 clamp(24px,5vw,64px) 24px", fontSize: 12, color: "rgba(0,0,0,.45)" }}>© 2026 withkiiro.com · MIT-licensed open source</footer>
      </main>
    </div>
  );
}
