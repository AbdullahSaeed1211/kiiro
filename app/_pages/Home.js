"use client";
import React from "react";
// Kiiro — product landing for the open-source CRM and its MCP gateway.
// Neoclassical art direction: editorial, heavy display type, halftone imagery.

const { useState, useRef, useEffect } = React;

const PAPER = "#F3EFE6", INK = "#0A0A0A", NYEL = "#FFE500";
const DISPLAY = "var(--neo-display)";
const COND = "var(--neo-cond)";
const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";
const IMG = {
  field: "/imagery/neo-classical-field.webp",
  dune: "/imagery/neo-golden-dune.webp",
  hand: "/imagery/neo-hand-light.webp",
  ruins: "/imagery/neo-ruins-launch.webp",
  figure: "/imagery/neo-figure-hill.webp",
  night: "/imagery/neo-night-dune.webp",
};

const CRM_REPO = "https://github.com/AbdullahSaeed1211/kiiro-crm";
const MCP_REPO = "https://github.com/AbdullahSaeed1211/ops-mcp";
const APP_LOGIN = "https://app.withkiiro.com/login";
const CAL_LINK = "https://cal.com/abdullahsaeed/15min?user=abdullahsaeed";

const H2 = { fontFamily: COND, fontWeight: 400, textTransform: "uppercase", lineHeight: 0.92, letterSpacing: "-0.01em", margin: 0 };
const WRAP = { maxWidth: 1160, margin: "0 auto", padding: "clamp(64px,9vw,120px) 28px" };

/* ---------- motion ---------- */
function useInView(th = 0.14) {
  const ref = useRef(null); const [s, set] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const inV = () => { const r = el.getBoundingClientRect(); return r.top < (innerHeight || 800) * 0.92 && r.bottom > 0; };
    if (inV()) { set(true); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (set(true), io.disconnect())), { threshold: th });
    io.observe(el);
    const on = () => inV() && (set(true), cl());
    addEventListener("scroll", on, { passive: true });
    const t = setTimeout(() => set(true), 1500);
    const cl = () => { io.disconnect(); removeEventListener("scroll", on); clearTimeout(t); };
    return cl;
  }, []);
  return [ref, s];
}
function Reveal({ children, delay = 0, y = 30, style = {} }) {
  const [ref, s] = useInView();
  return <div ref={ref} style={{ opacity: s ? 1 : 0, transform: s ? "none" : `translateY(${y}px)`, transition: `opacity .8s cubic-bezier(.2,.7,.2,1) ${delay}s, transform .8s cubic-bezier(.2,.7,.2,1) ${delay}s`, ...style }}>{children}</div>;
}

/* ---------- primitives ---------- */
function NeoBtn({ children, dark, big, href = "#", external }) {
  const [h, setH] = useState(false);
  const bg = dark ? INK : NYEL, fg = dark ? "#fff" : INK;
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ display: "inline-flex", alignItems: "center", gap: 10, textDecoration: "none",
        background: h ? (dark ? "#1c1c1c" : "#fff") : bg, color: fg,
        fontFamily: "var(--neo-body)", fontWeight: 700, fontSize: big ? 16 : 14, letterSpacing: "0.01em",
        padding: big ? "16px 28px" : "12px 22px", borderRadius: 999, border: dark ? "1px solid #333" : "1px solid " + NYEL,
        transition: "all .25s", transform: h ? "translateY(-2px)" : "none", boxShadow: h && !dark ? "0 10px 30px rgba(255,229,0,.35)" : "none" }}>
      {children}
    </a>
  );
}
function Kicker({ children, on = "#000" }) {
  return <div style={{ fontFamily: "var(--neo-body)", fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.28em", color: on === "#000" ? "rgba(0,0,0,.5)" : "rgba(255,255,255,.55)", marginBottom: 18 }}>{children}</div>;
}
function Frame({ children }) {
  return (
    <div style={{ borderRadius: 14, overflow: "hidden", border: "1px solid rgba(0,0,0,.14)", background: "#fff", boxShadow: "0 30px 80px rgba(0,0,0,.35)" }}>
      <div style={{ display: "flex", gap: 6, padding: "10px 14px", background: "#ECE8DF", borderBottom: "1px solid rgba(0,0,0,.08)" }}>
        {[0, 1, 2].map((i) => <span key={i} style={{ width: 10, height: 10, borderRadius: 999, background: "rgba(0,0,0,.18)" }} />)}
      </div>
      {children}
    </div>
  );
}
function Shot({ src, alt, eager }) {
  return (
    <Frame>
      <img src={src} alt={alt} width={1440} height={900} loading={eager ? "eager" : "lazy"} style={{ width: "100%", height: "auto" }} />
    </Frame>
  );
}

/* ---------- nav ---------- */
const NAV = [["Product", "#product"], ["Agents", "#agents"], ["MCP", "#mcp"], ["Features", "#features"], ["Self-host", "#self-host"]];
function Nav() {
  return (
    <div style={{ position: "fixed", top: 18, left: 0, right: 0, zIndex: 60, display: "flex", justifyContent: "center", padding: "0 16px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, width: "100%", maxWidth: 1160,
        background: "rgba(10,10,10,0.72)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)",
        border: "1px solid rgba(255,255,255,0.1)", borderRadius: 999, padding: "10px 12px 10px 22px" }}>
        <a href="/" style={{ fontFamily: DISPLAY, fontSize: 20, color: "#fff", lineHeight: 1, textDecoration: "none" }}>KIIRO</a>
        <nav className="neo-nav" style={{ display: "flex", gap: 4 }}>
          {NAV.map(([n, href]) => <a key={n} href={href} style={{ padding: "8px 14px", fontSize: 14, fontWeight: 500, color: "rgba(255,255,255,.72)", textDecoration: "none" }}>{n}</a>)}
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <a className="neo-nav" href={APP_LOGIN} style={{ padding: "8px 14px", fontSize: 14, fontWeight: 500, color: "rgba(255,255,255,.72)", textDecoration: "none" }}>Sign in</a>
          <NeoBtn href="/start">Get started</NeoBtn>
        </div>
      </div>
    </div>
  );
}

/* ---------- hero ---------- */
function Hero() {
  return (
    <section className="neo-halftone neo-grain" style={{ position: "relative", overflow: "hidden", background: INK }}>
      <img src={IMG.field} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,.6) 0%, rgba(0,0,0,.25) 30%, rgba(0,0,0,.6) 60%, rgba(10,10,10,1) 100%)" }} />
      <div style={{ position: "relative", zIndex: 3, maxWidth: 1160, margin: "0 auto", padding: "160px 28px 0", width: "100%" }}>
        <Reveal>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, background: NYEL, color: INK, padding: "7px 14px", borderRadius: 999, fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.18em", marginBottom: 26 }}>
            <span style={{ width: 7, height: 7, borderRadius: 999, background: INK }} /> Open-source CRM · MCP built in
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="neo-hero-h1" style={{ fontFamily: COND, fontWeight: 400, fontSize: "clamp(2.6rem, 5.6vw, 5rem)", lineHeight: 0.9, letterSpacing: "-0.01em", textTransform: "uppercase", margin: 0, color: "#fff" }}>
            Your team and<br />your <span style={{ color: NYEL }}>agents</span>,<br />one CRM
          </h1>
        </Reveal>
        <Reveal delay={0.16}>
          <p style={{ maxWidth: 600, marginTop: 26, fontSize: "clamp(1.05rem,1.4vw,1.3rem)", lineHeight: 1.55, color: "rgba(255,255,255,.86)" }}>
            Kiiro is a CRM and project workspace for service teams. Connect Claude, Codex or any MCP client, and your AI agents claim tasks, follow your written procedures and hand work back for review, under the same roles and audit trail as everyone else.
          </p>
        </Reveal>
        <Reveal delay={0.24}>
          <div style={{ display: "flex", gap: 12, marginTop: 34, flexWrap: "wrap" }}>
            <NeoBtn big href="/start">Get started →</NeoBtn>
            <NeoBtn big dark href={APP_LOGIN}>Sign in</NeoBtn>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 22px", marginTop: 22, color: "rgba(255,255,255,.65)", fontSize: 14 }}>
            <span>MIT licence</span><span>·</span><span>Cloudflare Workers, D1, R2</span><span>·</span><span>OAuth 2.1 for MCP clients</span>
          </div>
        </Reveal>
        <Reveal delay={0.32} style={{ marginTop: 64 }}>
          <Shot eager src="/product/dashboard.webp?v=2" alt="Kiiro's Today screen: attendance, a personal plan and leads that need a follow-up" />
        </Reveal>
      </div>
      <div style={{ height: 80 }} />
    </section>
  );
}

/* ---------- thesis (yellow) ---------- */
function Thesis() {
  return (
    <section style={{ background: NYEL, color: INK }}>
      <div className="neo-2" style={{ ...WRAP, display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 56, alignItems: "center" }}>
        <Reveal>
          <Kicker>The thesis</Kicker>
          <h2 style={{ ...H2, fontSize: "clamp(2.4rem,5vw,4.6rem)" }}>
            Agents don't need<br />another chat window.<br /><span style={{ WebkitTextStroke: "2px #0A0A0A", color: "transparent" }}>They need a desk.</span>
          </h2>
          <p style={{ maxWidth: 500, marginTop: 26, fontSize: 17, lineHeight: 1.6, color: "rgba(0,0,0,.72)" }}>
            An agent is only useful when it can see the work, take one piece of it, and leave a record a person can check. Kiiro gives agents a seat on the team: a member account, a token, a queue to claim from and a reviewer to hand back to.
          </p>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="neo-halftone" style={{ position: "relative", borderRadius: 20, overflow: "hidden", aspectRatio: "3/4", border: "1px solid rgba(0,0,0,.15)" }}>
            <img src={IMG.hand} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- product tour ---------- */
const TOUR = [
  { k: "Leads", src: "/product/leads-board.webp?v=2", d: "A board by stage with drag and drop, owners, sources and a first-response target." },
  { k: "Deals", src: "/product/deals-board.webp?v=2", d: "A won deal starts an onboarding project from a playbook, with tasks and due dates." },
  { k: "Clients", src: "/product/client.webp?v=2", d: "One page per client: contacts, deals, projects, tasks, files, email and billing." },
  { k: "Tasks", src: "/product/tasks-board.webp?v=2", d: "Table, board, calendar and timeline views, with subtasks and logged time." },
  { k: "Reports", src: "/product/figures.webp?v=2", d: "Open pipeline, revenue won per month, win rate and lead sources." },
];
function Tour() {
  const [i, setI] = useState(0);
  const t = TOUR[i];
  return (
    <section id="product" style={{ background: PAPER, color: INK, scrollMarginTop: 90 }}>
      <div style={WRAP}>
        <Reveal>
          <Kicker>The product</Kicker>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 20 }}>
            <h2 style={{ ...H2, fontSize: "clamp(2.2rem,4.6vw,4rem)", maxWidth: 720 }}>From first enquiry<br />to paid invoice.</h2>
            <p style={{ maxWidth: 360, color: "rgba(0,0,0,.6)", fontSize: 15.5, lineHeight: 1.6, margin: 0 }}>Leads, deals, clients, projects, tasks and billing in one workspace. Screenshots use the demo workspace; every name is fictional.</p>
          </div>
        </Reveal>
        <div role="tablist" aria-label="Product screens" style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 40 }}>
          {TOUR.map((x, n) => (
            <button key={x.k} role="tab" id={`tour-tab-${n}`} aria-selected={n === i} aria-controls="tour-panel" onClick={() => setI(n)}
              className="neo-tab" data-active={n === i}>
              {x.k}
            </button>
          ))}
        </div>
        <p key={t.k} className="neo-caption-in" style={{ margin: "18px 0 22px", fontSize: 16, color: "rgba(0,0,0,.72)", minHeight: 26 }}>{t.d}</p>
        <div id="tour-panel" role="tabpanel" aria-labelledby={`tour-tab-${i}`}>
          <Frame>
            {/* Every screen stays mounted and stacked, so switching cross-fades with no reload flash. */}
            <div style={{ display: "grid" }}>
              {TOUR.map((x, n) => (
                <img key={x.src} src={x.src} alt={n === i ? `${x.k}: ${x.d}` : ""} aria-hidden={n !== i} width={1440} height={900} loading="lazy"
                  className="neo-shot" data-active={n === i} style={{ gridArea: "1 / 1", width: "100%", height: "auto" }} />
              ))}
            </div>
          </Frame>
        </div>
      </div>
    </section>
  );
}

/* ---------- agents ---------- */
const STEPS = [
  ["Claim", "The agent takes the next task from the queue with an atomic lease. Twenty parallel claims on one task produce exactly one winner."],
  ["Follow", "Each claim arrives with the team's matching guides: versioned Markdown procedures selected by record type, project and keywords."],
  ["Finish", "One call completes the task with a note and logged time. Work it can't finish goes back with a reason."],
  ["Review", "Anything that needs a person is handed to a reviewer. Every step lands in the activity feed, like anyone else's work."],
];
function Agents() {
  return (
    <section id="agents" style={{ background: INK, color: "#fff", scrollMarginTop: 90 }}>
      <div style={WRAP}>
        <Reveal>
          <Kicker on="#fff">Agents are team members</Kicker>
          <h2 style={{ ...H2, fontSize: "clamp(2.2rem,5vw,4.4rem)" }}>Claim. Follow. Finish.<br /><span style={{ color: NYEL }}>Hand back.</span></h2>
        </Reveal>
        <div className="neo-3" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginTop: 48 }}>
          {STEPS.map(([h, d], n) => (
            <Reveal key={h} delay={n * 0.06}>
              <div style={{ height: "100%", boxSizing: "border-box", borderRadius: 20, padding: 26, background: "#111", border: "1px solid #262626" }}>
                <span style={{ fontFamily: COND, fontSize: 15, color: NYEL }}>{String(n + 1).padStart(2, "0")}</span>
                <h3 style={{ fontFamily: DISPLAY, fontSize: 20, margin: "14px 0 10px", lineHeight: 1.05 }}>{h}</h3>
                <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.55, color: "rgba(255,255,255,.7)" }}>{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="neo-3" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginTop: 40 }}>
          {[["1", "winner from 20 parallel claims"], ["15s", "for a revoked token to stop working"], ["14", "tools in the default MCP profile"], ["0", "rows shared between customers"]].map(([v, l], n) => (
            <Reveal key={l} delay={n * 0.06}>
              <div style={{ borderTop: "3px solid " + NYEL, paddingTop: 18 }}>
                <div style={{ fontFamily: COND, fontSize: "clamp(3rem,6vw,4.6rem)", lineHeight: 0.9 }}>{v}</div>
                <div style={{ fontSize: 14, color: "rgba(255,255,255,.6)", marginTop: 10 }}>{l}</div>
              </div>
            </Reveal>
          ))}
        </div>
        <p style={{ marginTop: 28, fontSize: 13.5, color: "rgba(255,255,255,.45)" }}>Agents are staff-role members. Pool tasks are visible only to agents, and read-only tokens cannot write.</p>
      </div>
    </section>
  );
}

/* ---------- MCP ---------- */
const ASKS = [
  ["You", "What's on my plate today?"],
  ["Agent", "Take the next urgent task, follow its guide, and mark it done with a summary."],
  ["You", "Which tasks are overdue, and who is free to take the unassigned ones?"],
  ["You", "Draft an invoice for this client with two line items. Show me the email before it goes out."],
  ["You", "What are my agents waiting to send? Approve the first."],
];
const PROFILES = [
  ["daily", "14 composite tools, a stable contract. The default."],
  ["agent", "The work queue, record context and review hand-off."],
  ["staff", "Daily tools plus record lookups."],
  ["admin", "Team, billing, calling and attendance for owners and managers."],
  ["full", "Every tool, for power use and automation."],
];
function Mcp() {
  return (
    <section id="mcp" style={{ background: PAPER, color: INK, scrollMarginTop: 90 }}>
      <div className="neo-2" style={{ ...WRAP, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "start" }}>
        <Reveal>
          <Kicker>The MCP gateway</Kicker>
          <h2 style={{ ...H2, fontSize: "clamp(2.2rem,4.6vw,4rem)" }}>Ask in plain words.<br />It does the whole job.</h2>
          <p style={{ maxWidth: 480, marginTop: 24, fontSize: 16.5, lineHeight: 1.6, color: "rgba(0,0,0,.72)" }}>
            A CRM's API has well over a hundred operations. Handing all of them to a model costs context and invites wrong calls. Kiiro's gateway gives each connection a small set of tools that each finish a whole job in one call, and returns names instead of IDs.
          </p>
          <p style={{ maxWidth: 480, fontSize: 16.5, lineHeight: 1.6, color: "rgba(0,0,0,.72)" }}>
            It holds no data and no credentials. Every call goes to the CRM with the caller's own token, so roles and record scope apply to agents exactly as they do to people.
          </p>
          <div style={{ marginTop: 28, borderRadius: 16, background: INK, color: "#fff", padding: "18px 20px", fontFamily: MONO, fontSize: 13.5, lineHeight: 1.7, overflowX: "auto" }}>
            <div style={{ color: "rgba(255,255,255,.45)" }}># add to Claude, Codex or any MCP client</div>
            <div>https://mcp.<span style={{ color: NYEL }}>your-domain</span>/t/<span style={{ color: NYEL }}>workspace</span>/mcp</div>
            <div style={{ color: "rgba(255,255,255,.45)", marginTop: 8 }}># sign in once with OAuth 2.1 + PKCE. Pick tools with ?profile=agent</div>
          </div>
          <div style={{ marginTop: 26, display: "grid", gap: 0 }}>
            {PROFILES.map(([p, d]) => (
              <div key={p} style={{ display: "grid", gridTemplateColumns: "84px 1fr", gap: 14, padding: "12px 0", borderTop: "1px solid rgba(0,0,0,.12)", fontSize: 14.5 }}>
                <code style={{ fontFamily: MONO, fontWeight: 700 }}>{p}</code><span style={{ color: "rgba(0,0,0,.68)" }}>{d}</span>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.12}>
          <div style={{ borderRadius: 22, background: "#fff", border: "1px solid rgba(0,0,0,.1)", padding: 22, display: "grid", gap: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".18em", color: "rgba(0,0,0,.45)" }}>Things people and agents ask</div>
            {ASKS.map(([who, q]) => (
              <div key={q} style={{ justifySelf: who === "You" ? "end" : "start", maxWidth: "88%", borderRadius: 16, padding: "12px 16px", fontSize: 15, lineHeight: 1.5,
                background: who === "You" ? INK : NYEL, color: who === "You" ? "#fff" : INK }}>
                <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".14em", opacity: .6, marginBottom: 4 }}>{who}</div>
                {q}
              </div>
            ))}
            <p style={{ margin: "6px 0 0", fontSize: 13, color: "rgba(0,0,0,.5)" }}>Every tool result reports how many CRM calls it made and how long it took.</p>
          </div>
          <div style={{ display: "flex", gap: 16, marginTop: 22, justifyContent: "center" }}>
            {["/product/mobile-dashboard.webp?v=2", "/product/mobile-leads.webp?v=2"].map((src, n) => (
              <img key={src} src={src} alt={n ? "Leads on a phone" : "Today on a phone"} width={1170} height={1992} loading="lazy"
                style={{ width: "42%", height: "auto", borderRadius: 22, border: "6px solid " + INK, boxShadow: "0 20px 50px rgba(0,0,0,.25)" }} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- band ---------- */
function Band() {
  return (
    <section className="neo-halftone neo-grain" style={{ position: "relative", minHeight: "70vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", textAlign: "center" }}>
      <img src={IMG.ruins} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.55)" }} />
      <Reveal style={{ position: "relative", zIndex: 3, padding: "0 24px" }}>
        <Kicker on="#fff">Isolated by construction</Kicker>
        <h2 style={{ ...H2, fontSize: "clamp(2.6rem,7vw,6rem)", lineHeight: 0.88, color: "#fff", maxWidth: 1000 }}>
          One Worker.<br />One database.<br /><span style={{ color: NYEL }}>Per customer.</span>
        </h2>
        <p style={{ maxWidth: 600, margin: "24px auto 0", fontSize: 16.5, lineHeight: 1.6, color: "rgba(255,255,255,.8)" }}>
          Every workspace runs as its own Cloudflare Worker with its own D1 database and R2 bucket. There are no shared rows and no cross-tenant queries, and each deployment is its own OAuth server.
        </p>
      </Reveal>
    </section>
  );
}

/* ---------- features ---------- */
const FEATURES = [
  ["Lead intake", "Hosted forms and embed code, Turnstile and rate limits, and rules that hand new leads to people in turn."],
  ["Pipeline", "Workflows per record type, stage requirements that name the missing fields, and duplicate warnings."],
  ["Clients", "Contacts, deals, projects, files, email threads and notes on one page."],
  ["Billing and portal", "Quotes that become invoices, and a private client link to accept quotes and see project progress."],
  ["Work", "Projects from playbooks, tasks with responsible people and watchers, repeating work and a Today screen."],
  ["Attendance", "Self check-in and out, personal history and a team view for managers."],
  ["Email and newsletter", "Templates, inbound routing to the right record, audiences and one-click unsubscribe."],
  ["Access and audit", "Owner, manager and staff roles with record-level scope, groups and a full activity trail."],
];
function Features() {
  return (
    <section id="features" style={{ background: PAPER, color: INK, scrollMarginTop: 90, borderTop: "1px solid rgba(0,0,0,.08)" }}>
      <div style={WRAP}>
        <Reveal>
          <Kicker>Everything a service team runs on</Kicker>
          <h2 style={{ ...H2, fontSize: "clamp(2.2rem,4.6vw,4rem)", maxWidth: 760 }}>Built for the people.<br />Open to the agents.</h2>
        </Reveal>
        <div className="neo-3" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginTop: 48 }}>
          {FEATURES.map(([h, d], n) => (
            <Reveal key={h} delay={(n % 4) * 0.05}>
              <div style={{ height: "100%", boxSizing: "border-box", borderRadius: 20, padding: 24, background: "#fff", border: "1px solid rgba(0,0,0,.1)" }}>
                <span style={{ fontFamily: COND, fontSize: 15, color: "rgba(0,0,0,.35)" }}>{String(n + 1).padStart(2, "0")}</span>
                <h3 style={{ fontFamily: DISPLAY, fontSize: 16.5, margin: "14px 0 10px", lineHeight: 1.1 }}>{h}</h3>
                <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.5, color: "rgba(0,0,0,.62)" }}>{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- self-host ---------- */
function SelfHost() {
  return (
    <section id="self-host" className="neo-halftone neo-grain" style={{ position: "relative", overflow: "hidden", background: INK, color: "#fff", scrollMarginTop: 90 }}>
      <img src={IMG.figure} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: .5 }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,.85), rgba(0,0,0,.72))" }} />
      <div className="neo-2" style={{ position: "relative", zIndex: 3, ...WRAP, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }}>
        <Reveal>
          <Kicker on="#fff">Open source · MIT</Kicker>
          <h2 style={{ ...H2, fontSize: "clamp(2.4rem,5.5vw,5rem)", lineHeight: 0.9 }}>Run it on<br />your own<br /><span style={{ color: NYEL }}>Cloudflare.</span></h2>
          <p style={{ maxWidth: 440, marginTop: 24, fontSize: 16.5, lineHeight: 1.6, color: "rgba(255,255,255,.75)" }}>
            Both pieces are public. Deploy the CRM, point the gateway at it, and connect your MCP client. Or book a call and I'll walk you through a workspace.
          </p>
          <div style={{ marginTop: 30, display: "flex", flexWrap: "wrap", gap: 12 }}>
            <NeoBtn big href="/start">Get started →</NeoBtn>
            <NeoBtn big dark href={CRM_REPO} external>Kiiro CRM on GitHub</NeoBtn>
          </div>
          <a href={CAL_LINK} style={{ display: "inline-block", marginTop: 20, color: NYEL, fontWeight: 700, textDecoration: "none" }}>Book a 15-minute walkthrough →</a>
        </Reveal>
        <Reveal delay={0.12}>
          <div style={{ background: "rgba(15,15,15,0.8)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", border: "1px solid rgba(255,255,255,.14)", borderRadius: 22, padding: 26 }}>
            <div style={{ fontFamily: DISPLAY, fontSize: 18, marginBottom: 16 }}>The stack</div>
            {[["CRM", "Next.js 16, Payload 3, TypeScript"], ["Runtime", "Cloudflare Workers, D1, R2"], ["Gateway", "Hono on Workers or Node, stateless"], ["Auth", "OAuth 2.1, dynamic client registration, PKCE"], ["Protocol", "Model Context Protocol"]].map(([k, v]) => (
              <div key={k} style={{ display: "grid", gridTemplateColumns: "96px 1fr", gap: 12, padding: "11px 0", borderTop: "1px solid rgba(255,255,255,.1)", fontSize: 14.5 }}>
                <span style={{ color: "rgba(255,255,255,.5)" }}>{k}</span><span>{v}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- footer ---------- */
function Footer() {
  return (
    <footer style={{ background: INK, color: "#fff", padding: "64px 28px 44px" }}>
      <div style={{ maxWidth: 1160, margin: "0 auto" }}>
        <div className="neo-2" style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr", gap: 32 }}>
          <div>
            <div style={{ fontFamily: DISPLAY, fontSize: 40, lineHeight: 1, marginBottom: 16 }}>KIIRO</div>
            <p style={{ color: "rgba(255,255,255,.6)", fontSize: 14, maxWidth: 300, lineHeight: 1.6, margin: 0 }}>An open-source CRM where people and AI agents share the work.</p>
            <a href="mailto:hello@withkiiro.com" style={{ display: "inline-block", marginTop: 16, color: NYEL, fontWeight: 700, textDecoration: "none" }}>hello@withkiiro.com</a>
          </div>
          {[["Product", [["Tour", "#product"], ["Agents", "#agents"], ["MCP", "#mcp"], ["Features", "#features"]]], ["Start", [["Get started", "/start"], ["Sign in", APP_LOGIN], ["Kiiro CRM", CRM_REPO], ["MCP gateway", MCP_REPO], ["Book a walkthrough", CAL_LINK]]]].map(([h, ls]) => (
            <div key={h}>
              <div style={{ textTransform: "uppercase", letterSpacing: ".14em", fontSize: 12, color: "rgba(255,255,255,.5)", marginBottom: 14, fontWeight: 700 }}>{h}</div>
              <nav style={{ display: "grid", gap: 10 }}>{ls.map(([l, href]) => <a key={l} href={href} style={{ color: "rgba(255,255,255,.75)", fontSize: 14, textDecoration: "none" }}>{l}</a>)}</nav>
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,.1)", marginTop: 44, paddingTop: 22, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10, color: "rgba(255,255,255,.4)", fontSize: 12 }}>
          <span>© 2026 withkiiro.com</span><span>MIT licensed. Built by Abdullah Saeed.</span>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div>
      <Nav /><Hero /><Thesis /><Tour /><Agents /><Mcp /><Band /><Features /><SelfHost /><Footer />
    </div>
  );
}
