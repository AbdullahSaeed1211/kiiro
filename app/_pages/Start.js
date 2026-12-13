"use client";
import React from "react";
// Kiiro — get started: request a hosted workspace, or self-host the open-source CRM.

const { useState, useEffect } = React;

const PAPER = "#F3EFE6", INK = "#0A0A0A", NYEL = "#FFE500";
const DISPLAY = "var(--neo-display)";
const COND = "var(--neo-cond)";
const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";
const CRM_REPO = "https://github.com/AbdullahSaeed1211/kiiro-crm";
const MCP_REPO = "https://github.com/AbdullahSaeed1211/ops-mcp";
const RUNBOOK = CRM_REPO + "/blob/main/docs/runbooks/provision-tenant.md";
const APP_LOGIN = "https://app.withkiiro.com/login";
const SIGNUP_URL = "https://api.withkiiro.com/signup";

const H2 = { fontFamily: COND, fontWeight: 400, textTransform: "uppercase", lineHeight: 0.92, letterSpacing: "-0.01em", margin: 0 };
const WRAP = { maxWidth: 1160, margin: "0 auto", padding: "clamp(56px,8vw,104px) 28px" };

function Kicker({ children, on = "#000" }) {
  return <div style={{ fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.28em", color: on === "#000" ? "rgba(0,0,0,.5)" : "rgba(255,255,255,.55)", marginBottom: 18 }}>{children}</div>;
}
function Btn({ children, href, dark, big }) {
  return (
    <a href={href} className={dark ? "neo-btn neo-btn-dark" : "neo-btn"} style={{ fontSize: big ? 16 : 14, padding: big ? "16px 28px" : "12px 22px" }}>{children}</a>
  );
}

function Nav() {
  return (
    <div style={{ position: "fixed", top: 18, left: 0, right: 0, zIndex: 60, display: "flex", justifyContent: "center", padding: "0 16px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, width: "100%", maxWidth: 1160,
        background: "rgba(10,10,10,0.72)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)",
        border: "1px solid rgba(255,255,255,0.1)", borderRadius: 999, padding: "10px 12px 10px 22px" }}>
        <a href="/" style={{ fontFamily: DISPLAY, fontSize: 20, color: "#fff", lineHeight: 1, textDecoration: "none" }}>KIIRO</a>
        <nav className="neo-nav" style={{ display: "flex", gap: 4 }}>
          {[["Product", "/#product"], ["Hosted", "#hosted"], ["Self-host", "#self-host"]].map(([n, href]) => (
            <a key={n} href={href} style={{ padding: "8px 14px", fontSize: 14, fontWeight: 500, color: "rgba(255,255,255,.72)", textDecoration: "none" }}>{n}</a>
          ))}
        </nav>
        <Btn href={APP_LOGIN}>Sign in</Btn>
      </div>
    </div>
  );
}

/* ---------- choose a path ---------- */
const PATHS = [
  { id: "hosted", tag: "Hosted by Kiiro", title: "Use our CRM", body: "We run your workspace for you: its own Worker, database and file bucket, at your-name.withkiiro.com. You get an owner invitation and start in the setup wizard.", cta: "Request a workspace" },
  { id: "self-host", tag: "Open source · MIT", title: "Self-host it", body: "Run the CRM and the MCP gateway on your own Cloudflare account. You own the code, the data and the bill.", cta: "Read the steps" },
];
function Hero() {
  return (
    <section className="neo-halftone neo-grain" style={{ position: "relative", overflow: "hidden", background: INK }}>
      <img src="/imagery/neo-golden-dune.webp" alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,.65), rgba(0,0,0,.45) 50%, rgba(10,10,10,1))" }} />
      <div style={{ position: "relative", zIndex: 3, maxWidth: 1160, margin: "0 auto", padding: "150px 28px 80px" }}>
        <Kicker on="#fff">Get started</Kicker>
        <h1 style={{ ...H2, fontSize: "clamp(2.6rem, 5.6vw, 5rem)", lineHeight: 0.9, color: "#fff" }}>
          Your workspace,<br /><span style={{ color: NYEL }}>your way.</span>
        </h1>
        <p style={{ maxWidth: 560, marginTop: 22, fontSize: "clamp(1.05rem,1.3vw,1.2rem)", lineHeight: 1.55, color: "rgba(255,255,255,.85)" }}>
          Every Kiiro workspace is isolated: one Worker, one database and one file bucket per team. Pick who runs it.
        </p>
        <div className="neo-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginTop: 44 }}>
          {PATHS.map((p, n) => (
            <a key={p.id} href={`#${p.id}`} className="neo-path" style={{ textDecoration: "none", borderRadius: 22, padding: 28, display: "flex", flexDirection: "column", gap: 14,
              background: n === 0 ? NYEL : "rgba(15,15,15,.82)", color: n === 0 ? INK : "#fff", border: n === 0 ? "none" : "1px solid rgba(255,255,255,.16)", backdropFilter: "blur(10px)" }}>
              <span style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".16em", opacity: .7 }}>{p.tag}</span>
              <span style={{ fontFamily: DISPLAY, fontSize: 26, lineHeight: 1.05 }}>{p.title}</span>
              <span style={{ fontSize: 15.5, lineHeight: 1.55, opacity: .8 }}>{p.body}</span>
              <span style={{ fontWeight: 700, marginTop: 6 }}>{p.cta} →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- hosted onboarding ---------- */
// Matches the CRM's business templates (packages/templates TEMPLATE_KEYS) and tenant schema.
const BUSINESS = [
  ["agency", "Agency & services"], ["blank", "General business"], ["accounting", "Accounting"], ["education", "Education"],
  ["health", "Healthcare"], ["home-inspection", "Home inspection"], ["legal", "Legal"], ["real-estate", "Real estate"], ["travel", "Travel"],
];
const SIZES = ["Just me", "2–5", "6–20", "21–50", "50+"];
const CURRENCIES = ["USD", "EUR", "GBP", "INR", "AED", "SAR", "CAD", "AUD", "SGD"];
const SWATCHES = [["Ink", "#111111"], ["Royal", "#2747D9"], ["Forest", "#1F7A4D"], ["Plum", "#6B2FA3"], ["Ocean", "#0E7490"], ["Crimson", "#B42335"]];
const CLIENTS = ["Claude", "Codex", "Cursor", "Another MCP client"];
const STEP_NAMES = ["Workspace", "Business", "Brand", "Team", "Review"];
const STORE = "kiiro-onboarding-v1";
const slugify = (v) => v.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 30);
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const SLUG = /^[a-z][a-z0-9-]{1,28}[a-z0-9]$/;

function initial() {
  let tz = "UTC";
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"; } catch {}
  return { workspace: "", subdomain: "", template: "agency", size: SIZES[1], currency: "USD", timezone: tz, locale: "en",
    color: "#111111", name: "", email: "", teammates: "", agents: true, clients: ["Claude"], notes: "", website: "" };
}
function problems(f, step) {
  const p = {};
  if (step === 0) {
    if (!f.workspace.trim()) p.workspace = "Name your workspace.";
    if (!SLUG.test(f.subdomain)) p.subdomain = "Use 3–30 lowercase letters, numbers or dashes, starting with a letter.";
  }
  if (step === 2 && !/^#[0-9a-f]{6}$/i.test(f.color)) p.color = "Pick a colour or enter a hex value like #111111.";
  if (step === 3) {
    if (!f.name.trim()) p.name = "Tell us who owns the workspace.";
    if (!EMAIL.test(f.email.trim())) p.email = "Enter the owner's email.";
    const bad = f.teammates.split(/[\s,;]+/).filter(Boolean).filter((e) => !EMAIL.test(e));
    if (bad.length) p.teammates = `Check ${bad.slice(0, 2).join(", ")}.`;
  }
  return p;
}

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
function Choice({ active, onClick, children, style }) {
  return <button type="button" onClick={onClick} className="neo-choice" data-active={active} style={style}>{children}</button>;
}

/** A miniature of the workspace so people see their colour before they commit to it. */
function Preview({ f }) {
  const label = BUSINESS.find(([k]) => k === f.template)?.[1] ?? "";
  return (
    <div style={{ borderRadius: 16, overflow: "hidden", border: "1px solid rgba(0,0,0,.12)", background: "#FBFAF8", display: "grid", gridTemplateColumns: "150px 1fr", minHeight: 200, fontSize: 12 }}>
      <div style={{ background: "#F2F0EC", padding: 12, display: "grid", alignContent: "start", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7, fontWeight: 700 }}>
          <span style={{ width: 20, height: 20, borderRadius: 6, background: f.color, color: "#fff", display: "grid", placeContent: "center", fontSize: 11 }}>{(f.workspace || "K").trim().charAt(0).toUpperCase()}</span>
          <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.workspace || "Your workspace"}</span>
        </div>
        {["Today", "Tasks", "Leads", "Deals"].map((x, n) => (
          <span key={x} style={{ padding: "5px 8px", borderRadius: 6, background: n === 2 ? "rgba(0,0,0,.07)" : "transparent", color: "rgba(0,0,0,.75)" }}>{x}</span>
        ))}
      </div>
      <div style={{ padding: 14, display: "grid", alignContent: "start", gap: 10 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontWeight: 700, fontSize: 14 }}>Leads</span>
          <span style={{ background: f.color, color: "#fff", borderRadius: 7, padding: "5px 10px", fontWeight: 600 }}>Create lead</span>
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

function Hosted() {
  const [f, setF] = useState(initial);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [touchedSlug, setTouchedSlug] = useState(false);
  const [errors, setErrors] = useState({});
  const [state, setState] = useState({ status: "idle", error: "" });

  // Keep progress across reloads; cleared once the request is sent.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE) || "null");
      if (saved?.f) { setF((s) => ({ ...s, ...saved.f, website: "" })); setStep(Math.min(saved.step ?? 0, 4)); setTouchedSlug(true); }
    } catch {}
  }, []);
  useEffect(() => {
    if (state.status === "sent") return;
    try { localStorage.setItem(STORE, JSON.stringify({ f: { ...f, website: "" }, step })); } catch {}
  }, [f, step, state.status]);

  const update = (k, v) => setF((s) => {
    const next = { ...s, [k]: v };
    if (k === "workspace" && !touchedSlug) next.subdomain = slugify(v);
    return next;
  });
  const bind = (k) => ({ value: f[k], onChange: (e) => update(k, e.target.value) });
  const go = (to) => {
    if (to > step) {
      const p = problems(f, step);
      setErrors(p);
      if (Object.keys(p).length) return;
    }
    setDir(to > step ? 1 : -1);
    setErrors({});
    setStep(to);
    document.getElementById("hosted")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const submit = async () => {
    for (const s of [0, 2, 3]) {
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
      requestAnimationFrame(() => document.getElementById("hosted")?.scrollIntoView({ behavior: "smooth", block: "start" }));
    } catch (err) {
      setState({ status: "idle", error: err.message });
    }
  };

  const business = BUSINESS.find(([k]) => k === f.template)?.[1];
  const teammates = f.teammates.split(/[\s,;]+/).filter(Boolean);

  const panels = [
    <div key="0" style={{ display: "grid", gap: 18 }}>
      <Field label="Workspace name" error={errors.workspace}>
        <input autoFocus maxLength={80} {...bind("workspace")} placeholder="Northwind Studio" style={INPUT} />
      </Field>
      <Field label="Address" error={errors.subdomain} hint="This is where your team signs in.">
        <div style={{ display: "flex", alignItems: "center", border: "1px solid rgba(0,0,0,.18)", borderRadius: 12, overflow: "hidden", background: "#fff" }}>
          <input maxLength={30} value={f.subdomain} onChange={(e) => { setTouchedSlug(true); update("subdomain", slugify(e.target.value)); }}
            placeholder="northwind" style={{ ...INPUT, border: "none", borderRadius: 0, flex: 1, minWidth: 0 }} />
          <span style={{ padding: "0 16px", color: "rgba(0,0,0,.55)", fontSize: 15, whiteSpace: "nowrap" }}>.withkiiro.com</span>
        </div>
      </Field>
    </div>,
    <div key="1" style={{ display: "grid", gap: 18 }}>
      <Field label="What kind of business?" hint="Sets up your pipelines, fields and wording. You can change it in the setup wizard.">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 8 }}>
          {BUSINESS.map(([k, l]) => <Choice key={k} active={f.template === k} onClick={() => update("template", k)}>{l}</Choice>)}
        </div>
      </Field>
      <Field label="Team size">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {SIZES.map((s) => <Choice key={s} active={f.size === s} onClick={() => update("size", s)}>{s}</Choice>)}
        </div>
      </Field>
      <div className="neo-3" style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr 1fr", gap: 12 }}>
        <Field label="Currency"><select {...bind("currency")} style={INPUT}>{CURRENCIES.map((c) => <option key={c}>{c}</option>)}</select></Field>
        <Field label="Timezone"><input maxLength={60} {...bind("timezone")} style={INPUT} /></Field>
        <Field label="Language"><select {...bind("locale")} style={INPUT}><option value="en">English</option><option value="es">Español</option></select></Field>
      </div>
    </div>,
    <div key="2" style={{ display: "grid", gap: 18 }}>
      <Field label="Brand colour" error={errors.color} hint="Used for buttons, highlights and the sign-in page.">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
          {SWATCHES.map(([n, hex]) => (
            <button key={hex} type="button" title={n} aria-label={n} aria-pressed={f.color.toLowerCase() === hex.toLowerCase()} onClick={() => update("color", hex)} className="neo-swatch"
              data-active={f.color.toLowerCase() === hex.toLowerCase()} style={{ background: hex }} />
          ))}
          <input aria-label="Custom colour" type="color" value={/^#[0-9a-f]{6}$/i.test(f.color) ? f.color : "#111111"} onChange={(e) => update("color", e.target.value)}
            style={{ width: 40, height: 40, border: "1px solid rgba(0,0,0,.18)", borderRadius: 10, padding: 2, background: "#fff", cursor: "pointer" }} />
          <input aria-label="Hex value" maxLength={7} {...bind("color")} style={{ ...INPUT, width: 120, height: 40, fontFamily: MONO, fontSize: 14 }} />
        </div>
      </Field>
      <Preview f={f} />
    </div>,
    <div key="3" style={{ display: "grid", gap: 18 }}>
      <div className="neo-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <Field label="Owner's name" error={errors.name}><input maxLength={80} autoComplete="name" {...bind("name")} style={INPUT} /></Field>
        <Field label="Owner's work email" error={errors.email}><input type="email" maxLength={120} autoComplete="email" {...bind("email")} style={INPUT} /></Field>
      </div>
      <Field label="Teammates to invite (optional)" error={errors.teammates} hint="Email addresses, separated by commas. You can also invite people later.">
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
    <div key="4" style={{ display: "grid", gap: 14 }}>
      {[
        ["Workspace", `${f.workspace} · ${f.subdomain}.withkiiro.com`, 0],
        ["Business", `${business} · ${f.size} · ${f.currency} · ${f.timezone} · ${f.locale === "es" ? "Español" : "English"}`, 1],
        ["Brand", f.color.toUpperCase(), 2],
        ["Owner", `${f.name} · ${f.email}`, 3],
        ["Teammates", teammates.length ? teammates.join(", ") : "None yet", 3],
        ["Agents", f.agents ? (f.clients.length ? f.clients.join(", ") : "Yes") : "Not now", 3],
      ].map(([k, v, s]) => (
        <div key={k} style={{ display: "grid", gridTemplateColumns: "110px 1fr auto", gap: 12, alignItems: "center", padding: "12px 0", borderTop: "1px solid rgba(0,0,0,.1)", fontSize: 14.5 }}>
          <span style={{ color: "rgba(0,0,0,.55)" }}>{k}</span>
          <span style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0, wordBreak: "break-word" }}>
            {k === "Brand" && <span style={{ width: 16, height: 16, borderRadius: 5, background: f.color, flexShrink: 0 }} />}{v}
          </span>
          <button type="button" onClick={() => go(s)} style={{ background: "none", border: "none", textDecoration: "underline", cursor: "pointer", fontSize: 13, color: INK }}>Edit</button>
        </div>
      ))}
      <p style={{ margin: "6px 0 0", fontSize: 13, color: "rgba(0,0,0,.55)", lineHeight: 1.55 }}>
        We use these details only to set up your workspace and contact you about it. Your workspace gets its own database; nobody else's data shares it.
      </p>
    </div>,
  ];

  if (state.status === "sent") {
    return (
      <section id="hosted" style={{ background: PAPER, color: INK, scrollMarginTop: 90 }}>
        <div style={{ ...WRAP, maxWidth: 760, textAlign: "center" }}>
          <div className="neo-caption-in">
            <span style={{ display: "inline-grid", placeContent: "center", width: 64, height: 64, borderRadius: 999, background: INK, color: NYEL, fontSize: 28 }}>✓</span>
            <h2 style={{ ...H2, fontSize: "clamp(2.2rem,4.4vw,3.6rem)", marginTop: 22 }}>Your workspace<br />is on its way.</h2>
            <p style={{ maxWidth: 520, margin: "20px auto 0", fontSize: 16.5, lineHeight: 1.6, color: "rgba(0,0,0,.7)" }}>
              We're setting up <strong>{f.subdomain}.withkiiro.com</strong>. The owner invitation goes to <strong>{f.email}</strong> when it's ready.
            </p>
            <ol style={{ listStyle: "none", padding: 0, margin: "34px auto 0", maxWidth: 520, textAlign: "left", display: "grid" }}>
              {[["Open your invitation", "Choose a password. The link works once."],
                ["Finish the setup wizard", `Confirm ${business} and your pipelines appear.`],
                [teammates.length ? `Invite ${teammates.length === 1 ? "your teammate" : `your ${teammates.length} teammates`}` : "Invite your team", "From Settings → Members."],
                ...(f.agents ? [["Connect your agent", `Your MCP address comes with the invitation. Add it to ${f.clients[0] || "your MCP client"} and sign in once.`]] : [])].map(([h, d], n) => (
                <li key={h} style={{ display: "grid", gridTemplateColumns: "40px 1fr", gap: 12, padding: "14px 0", borderTop: "1px solid rgba(0,0,0,.12)" }}>
                  <span style={{ fontFamily: COND, fontSize: 20 }}>{String(n + 1).padStart(2, "0")}</span>
                  <span><strong>{h}</strong><span style={{ display: "block", color: "rgba(0,0,0,.6)", fontSize: 14.5, marginTop: 3 }}>{d}</span></span>
                </li>
              ))}
            </ol>
            <div style={{ marginTop: 30, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <a href="/" className="neo-btn neo-btn-dark" style={{ fontSize: 14, padding: "12px 22px" }}>Back to the product</a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="hosted" style={{ background: PAPER, color: INK, scrollMarginTop: 90 }}>
      <div style={{ ...WRAP, maxWidth: 860 }}>
        <Kicker>Hosted by Kiiro</Kicker>
        <h2 style={{ ...H2, fontSize: "clamp(2.2rem,4.4vw,3.6rem)" }}>Set up your workspace.</h2>
        <ol aria-label="Onboarding steps" style={{ listStyle: "none", padding: 0, margin: "30px 0 0", display: "grid", gridTemplateColumns: `repeat(${STEP_NAMES.length}, 1fr)`, gap: 8 }}>
          {STEP_NAMES.map((n, k) => (
            <li key={n} aria-current={k === step ? "step" : undefined}>
              <button type="button" onClick={() => k < step && go(k)} disabled={k > step} className="neo-step" data-state={k < step ? "done" : k === step ? "now" : "next"}>
                <span className="neo-step-bar" />
                <span style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".12em" }}>{k < step ? "✓ " : ""}{n}</span>
              </button>
            </li>
          ))}
        </ol>
        <form onSubmit={(e) => { e.preventDefault(); step < 4 ? go(step + 1) : submit(); }} noValidate
          style={{ marginTop: 26, background: "#fff", border: "1px solid rgba(0,0,0,.1)", borderRadius: 24, padding: "clamp(20px,3vw,32px)", boxShadow: "0 24px 60px rgba(0,0,0,.08)", overflow: "hidden" }}>
          <div key={step} className={dir > 0 ? "neo-step-in" : "neo-step-back"}>
            <div style={{ fontFamily: DISPLAY, fontSize: 20, marginBottom: 20 }}>
              {["Name your workspace", "Tell us about the business", "Make it yours", "Who's on the team?", "Check and send"][step]}
            </div>
            {panels[step]}
          </div>
          {/* Honeypot: people never see this field; bots fill it. */}
          <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={(e) => update("website", e.target.value)}
            style={{ position: "absolute", left: "-10000px", width: 1, height: 1, opacity: 0 }} />
          {state.error && <p role="alert" style={{ margin: "18px 0 0", color: "#B42318", fontSize: 14 }}>{state.error}</p>}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 28, gap: 12 }}>
            {step > 0
              ? <button type="button" onClick={() => go(step - 1)} className="neo-btn neo-btn-ghost" style={{ fontSize: 14, padding: "12px 20px" }}>← Back</button>
              : <span style={{ fontSize: 13, color: "rgba(0,0,0,.5)" }}>Takes about two minutes.</span>}
            <button type="submit" disabled={state.status === "sending"} className="neo-btn neo-btn-dark" style={{ fontSize: 15, padding: "14px 24px", border: "none", cursor: "pointer" }}>
              {step < 4 ? "Continue →" : state.status === "sending" ? "Sending…" : "Create my workspace →"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

/* ---------- self-host ---------- */
const SELF = [
  ["Clone and install", "Node.js 22 and pnpm 10.", `git clone ${CRM_REPO}.git\ncd kiiro-crm && pnpm install`],
  ["Describe your workspace", "Keep tenant files in a private directory, outside the repository.", `export KIIRO_TENANTS_DIR=../my-tenants\npnpm tenant:new acme --name "Acme" \\\n  --owner-email you@acme.com --owner-name "You" --host crm.acme.com`],
  ["Build once", "One OpenNext build serves every workspace.", `pnpm gen:wrangler\npnpm --filter web exec opennextjs-cloudflare build`],
  ["Provision", "Creates the D1 database and R2 bucket, uploads secrets, migrates, deploys, seeds and prints the owner invitation.", `export CLOUDFLARE_API_TOKEN=… CLOUDFLARE_ACCOUNT_ID=…\nexport TURNSTILE_SECRET_ACME=…\nOPS_ALLOW_LIVE=1 pnpm tenant:provision acme --execute`],
  ["Connect agents", "Deploy the MCP gateway and point it at your workspace.", `git clone ${MCP_REPO}.git`],
];
function SelfHost() {
  return (
    <section id="self-host" style={{ background: INK, color: "#fff", scrollMarginTop: 90 }}>
      <div style={WRAP}>
        <Kicker on="#fff">Open source · MIT</Kicker>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 20 }}>
          <h2 style={{ ...H2, fontSize: "clamp(2.2rem,4.4vw,3.8rem)" }}>Run it on<br /><span style={{ color: NYEL }}>your Cloudflare.</span></h2>
          <p style={{ maxWidth: 380, margin: 0, fontSize: 15.5, lineHeight: 1.6, color: "rgba(255,255,255,.65)" }}>
            These are the same commands we use to run hosted workspaces. The <a href={RUNBOOK} style={{ color: NYEL }}>provisioning runbook</a> covers reruns and recovery.
          </p>
        </div>
        <ol style={{ listStyle: "none", padding: 0, margin: "44px 0 0", display: "grid", gap: 14 }}>
          {SELF.map(([h, d, code], n) => (
            <li key={h} className="neo-2" style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 24, alignItems: "start", padding: 24, borderRadius: 20, background: "#111", border: "1px solid #262626" }}>
              <div>
                <span style={{ fontFamily: COND, fontSize: 15, color: NYEL }}>{String(n + 1).padStart(2, "0")}</span>
                <h3 style={{ fontFamily: DISPLAY, fontSize: 19, margin: "10px 0 8px", lineHeight: 1.1 }}>{h}</h3>
                <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.55, color: "rgba(255,255,255,.68)" }}>{d}</p>
              </div>
              <pre style={{ margin: 0, padding: "16px 18px", borderRadius: 14, background: "#000", border: "1px solid #222", fontFamily: MONO, fontSize: 13, lineHeight: 1.7, color: "#E8E8E8", overflowX: "auto", whiteSpace: "pre" }}>{code}</pre>
            </li>
          ))}
        </ol>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 34 }}>
          <Btn big href={CRM_REPO}>Kiiro CRM on GitHub →</Btn>
          <Btn big dark href={MCP_REPO}>MCP gateway →</Btn>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: INK, color: "rgba(255,255,255,.45)", padding: "28px", borderTop: "1px solid rgba(255,255,255,.08)", fontSize: 12 }}>
      <div style={{ maxWidth: 1160, margin: "0 auto", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
        <span>© 2026 withkiiro.com</span>
        <span><a href="/" style={{ color: "inherit" }}>Product</a> · <a href={APP_LOGIN} style={{ color: "inherit" }}>Sign in</a> · MIT licensed</span>
      </div>
    </footer>
  );
}

export default function Start() {
  return (
    <div>
      <Nav /><Hero /><Hosted /><SelfHost /><Footer />
    </div>
  );
}
