"use client";
import React from "react";
// Kiiro — Neoclassical art-direction landing. Editorial, heavy display type, baroque halftone imagery.

const { useState, useRef, useEffect } = React;

const PAPER = "#F3EFE6", INK = "#0A0A0A", NYEL = "#FFE500";
const DISPLAY = "var(--neo-display)";
const COND = "var(--neo-cond)";
const IMG = {
  field: "/imagery/neo-classical-field.webp",
  dune: "/imagery/neo-golden-dune.webp",
  hand: "/imagery/neo-hand-light.webp",
  ruins: "/imagery/neo-ruins-launch.webp",
  villa: "/imagery/neo-villa.webp",
  bridge: "/imagery/neo-bridge.webp",
  coast: "/imagery/neo-coast.webp",
  figure: "/imagery/neo-figure-hill.webp",
  night: "/imagery/neo-night-dune.webp",
  lotus: "/imagery/neo-villa.webp",
  simply: "/imagery/neo-bridge.webp",
  sproutly: "/imagery/neo-coast.webp",
  midori: "/imagery/neo-golden-dune.webp",
  academy: "/imagery/blog-column-garden.webp",
  scale: "/imagery/neo-classical-field.webp",
  philosopher: "/imagery/neo-night-dune.webp",
  theater: "/imagery/blog-redwoods.webp",
  scribe: "/imagery/blog-lake-valley.webp",
};

// Real Cal.com booking link.
const CAL_LINK = "https://cal.com/abdullahsaeed/15min?user=abdullahsaeed";

// Cross-page site map (relative from any templates/<slug>/ folder).
const SITE = {
  Home: "/",
  Services: "/services",
  Work: "/work",
  Journal: "/blog",
  Pricing: "/pricing",
  Contact: "/contact",
  Studio: "/about",
};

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
function CountUp({ to, prefix = "", suffix = "", dur = 1600 }) {
  const [ref, s] = useInView(0.4); const [v, setV] = useState(0); const d = useRef(false);
  useEffect(() => {
    if (!s || d.current) return; d.current = true; const t0 = performance.now();
    const tick = (n) => { const p = Math.min((n - t0) / dur, 1); setV(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }, [s]);
  return <span ref={ref}>{prefix}{v}{suffix}</span>;
}

/* ---------- primitives ---------- */
function NeoBtn({ children, dark, big, href = "#", onClick }) {
  const [h, setH] = useState(false);
  const bg = dark ? INK : NYEL, fg = dark ? "#fff" : INK;
  return (
    <a href={href} onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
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

/* ---------- nav ---------- */
const NAV = ["Services", "Work", "Journal", "Pricing", "Contact", "Studio"];
function Nav() {
  return (
    <div style={{ position: "fixed", top: 18, left: 0, right: 0, zIndex: 60, display: "flex", justifyContent: "center", padding: "0 16px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, width: "100%", maxWidth: 1160,
        background: "rgba(10,10,10,0.72)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)",
        border: "1px solid rgba(255,255,255,0.1)", borderRadius: 999, padding: "10px 12px 10px 22px" }}>
        <a href={SITE.Home} style={{ fontFamily: DISPLAY, fontSize: 20, color: "#fff", lineHeight: 1, textDecoration: "none" }}>KIIRO</a>
        <nav className="neo-nav" style={{ display: "flex", gap: 4 }}>
          {NAV.map((n) => <a key={n} href={SITE[n]} style={{ padding: "8px 14px", fontSize: 14, fontWeight: 500, color: "rgba(255,255,255,.72)", textDecoration: "none" }}>{n}</a>)}
        </nav>
        <NeoBtn href={CAL_LINK}>Book a call</NeoBtn>
      </div>
    </div>
  );
}

/* ---------- hero ---------- */
function Hero() {
  const [url, setUrl] = useState("");
  const submitAudit = async (e) => {
    if (e) e.preventDefault();
    if (!url.trim()) return;
    try {
      await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url, source: "hero-audit" }) });
    } catch (err) { console.error(err); }
    window.location.href = "/thank-you";
  };
  return (
    <section className="neo-halftone neo-grain" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "flex-end", overflow: "hidden" }}>
      <img src={IMG.field} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,.1) 35%, rgba(0,0,0,.4) 70%, rgba(0,0,0,.95) 100%)" }} />
      <div style={{ position: "relative", zIndex: 3, maxWidth: 1160, margin: "0 auto", padding: "150px 28px 72px", width: "100%" }}>
        <Reveal>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, background: NYEL, color: INK, padding: "7px 14px", borderRadius: 999, fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.18em", marginBottom: 26 }}>
            <span style={{ width: 7, height: 7, borderRadius: 999, background: INK }} /> Conversion-first web studio
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="neo-hero-h1" style={{ fontFamily: COND, fontWeight: 400, fontSize: "clamp(3rem, 9vw, 8rem)", lineHeight: 0.86, letterSpacing: "-0.01em", textTransform: "uppercase", margin: 0, color: "#fff" }}>
            Websites,<br /><span style={{ color: NYEL }}>sculpted</span> to sell
          </h1>
        </Reveal>
        <Reveal delay={0.16}>
          <p style={{ maxWidth: 560, marginTop: 26, fontSize: "clamp(1.05rem,1.4vw,1.3rem)", lineHeight: 1.55, color: "rgba(255,255,255,.86)", fontWeight: 400 }}>
            The craft of a design studio. The speed of a freelancer. One flat fee to turn attention into revenue — in 7–14 days.
          </p>
        </Reveal>
        <Reveal delay={0.24}>
          <form onSubmit={submitAudit} style={{ display: "flex", gap: 10, marginTop: 34, flexWrap: "wrap", maxWidth: 540 }}>
            <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="yourbusiness.com"
              style={{ flex: "1 1 240px", minWidth: 220, height: 54, borderRadius: 999, border: "1px solid rgba(255,255,255,.25)", background: "rgba(0,0,0,.4)", color: "#fff", padding: "0 22px", fontFamily: "var(--neo-body)", fontSize: 16, outline: "none", backdropFilter: "blur(6px)" }} />
            <NeoBtn big onClick={submitAudit}>Get my free audit →</NeoBtn>
          </form>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 22, color: "rgba(255,255,255,.7)", fontSize: 14 }}>
            <span style={{ color: NYEL, letterSpacing: 2 }}>★★★★★</span> 5.0 · 15+ businesses launched · delivered in 24h
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- manifesto (yellow) ---------- */
function Manifesto() {
  return (
    <section style={{ background: NYEL, color: INK, position: "relative", overflow: "hidden" }}>
      <div className="neo-2" style={{ maxWidth: 1160, margin: "0 auto", padding: "clamp(64px,9vw,120px) 28px", display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 56, alignItems: "center" }}>
        <Reveal>
          <div>
            <Kicker>The thesis</Kicker>
            <h2 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(2.4rem,5vw,4.6rem)", lineHeight: 0.92, letterSpacing: "-0.01em", margin: 0 }}>
              A beautiful site<br />isn't the goal.<br /><span style={{ WebkitTextStroke: "2px #0A0A0A", color: "transparent" }}>Revenue is.</span>
            </h2>
            <p style={{ maxWidth: 460, marginTop: 26, fontSize: 17, lineHeight: 1.6, color: "rgba(0,0,0,.72)" }}>
              Most websites are digital sculpture — admired, then ignored. We engineer yours around one purpose: turning a visitor's attention into money in your account.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="neo-halftone" style={{ position: "relative", borderRadius: 20, overflow: "hidden", aspectRatio: "3/4", border: "1px solid rgba(0,0,0,.15)" }}>
            <img src={IMG.hand} alt="Reaching into the light" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- services (paper) ---------- */
const SVC = [
  { t: "Conversion Websites", d: "Custom, fast, and engineered to convert. Our core craft.", big: true },
  { t: "Brand Identity", d: "Logo, palette & type that command the category." },
  { t: "Google Ads", d: "Spend that pays back — pointed at a page that closes." },
  { t: "Social Media", d: "On-brand content that keeps you top of mind." },
  { t: "Business Setup", d: "Workspace, email, domain & profile — done for you." },
  { t: "Quick-Commerce", d: "Storefronts ready to take orders on day one." },
];
function Services() {
  return (
    <section id="services" style={{ background: PAPER, color: INK }}>
      <div style={{ maxWidth: 1160, margin: "0 auto", padding: "clamp(64px,9vw,120px) 28px" }}>
        <Reveal>
          <Kicker>Everything under one roof</Kicker>
          <h2 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(2.2rem,4.6vw,4rem)", lineHeight: 0.94, letterSpacing: "-0.01em", margin: 0, maxWidth: 760 }}>
            One studio for your<br />whole presence.
          </h2>
        </Reveal>
        <div className="neo-3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginTop: 48 }}>
          {SVC.map((s, i) => (
            <Reveal key={i} delay={(i % 3) * 0.06} style={s.big ? { gridColumn: "span 1", gridRow: "span 2" } : {}}>
              <div style={{ height: "100%", boxSizing: "border-box", borderRadius: 20, padding: 26, minHeight: s.big ? 300 : 0,
                background: s.big ? INK : "#fff", color: s.big ? "#fff" : INK, border: "1px solid rgba(0,0,0,.1)",
                display: "flex", flexDirection: "column", justifyContent: s.big ? "space-between" : "flex-start", position: "relative", overflow: "hidden" }}>
                {s.big && <div className="neo-halftone" style={{ position: "absolute", inset: 0, opacity: .5 }}><img src={IMG.dune} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: .5 }} /></div>}
                <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontFamily: COND, fontSize: 15, color: s.big ? NYEL : "rgba(0,0,0,.35)" }}>{String(i + 1).padStart(2, "0")}</span>
                  {s.big && <span style={{ background: NYEL, color: INK, fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 999, textTransform: "uppercase", letterSpacing: ".1em" }}>Most requested</span>}
                </div>
                <div style={{ position: "relative", marginTop: s.big ? 0 : 16 }}>
                  <h3 style={{ fontFamily: DISPLAY, fontSize: s.big ? 26 : 17, margin: "0 0 10px", lineHeight: 1.05, letterSpacing: "-0.01em" }}>{s.t}</h3>
                  <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.5, color: s.big ? "rgba(255,255,255,.75)" : "rgba(0,0,0,.6)" }}>{s.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- full-bleed quote band ---------- */
function Band() {
  return (
    <section className="neo-halftone neo-grain" style={{ position: "relative", minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", textAlign: "center" }}>
      <img src={IMG.ruins} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.5)" }} />
      <Reveal style={{ position: "relative", zIndex: 3, padding: "0 24px" }}>
        <Kicker on="#fff">From ruins to launch</Kicker>
        <h2 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(2.8rem,8vw,7rem)", lineHeight: 0.86, letterSpacing: "-0.01em", margin: 0, color: "#fff", maxWidth: 1000 }}>
          Your old site is<br />a <span style={{ color: NYEL }}>relic</span>. Let's<br />build the rocket.
        </h2>
        <div style={{ marginTop: 34 }}><NeoBtn big>Start your project →</NeoBtn></div>
      </Reveal>
    </section>
  );
}

/* ---------- packages ---------- */
const PKG = [
  { n: "Launch", p: "$900", best: false, f: ["1–5 page conversion site", "Copywriting included", "SEO foundations", "Live in 7 days"] },
  { n: "Growth", p: "$1,900", best: true, f: ["Up to 10 pages", "Lead capture + automations", "Advanced SEO + analytics", "CRM / booking integration", "Live in 10–14 days"] },
  { n: "Signature", p: "$3,500", best: false, f: ["Full brand identity", "E-commerce / quick-commerce", "Conversion copy + strategy", "Priority build & support"] },
];
function Packages() {
  return (
    <section id="pricing" style={{ background: INK, color: "#fff" }}>
      <div style={{ maxWidth: 1160, margin: "0 auto", padding: "clamp(64px,9vw,120px) 28px" }}>
        <Reveal style={{ textAlign: "center" }}>
          <Kicker on="#fff">One-time pricing</Kicker>
          <h2 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(2.2rem,5vw,4.4rem)", lineHeight: 0.92, margin: 0 }}>Own it. No monthly ransom.</h2>
          <p style={{ color: "rgba(255,255,255,.6)", marginTop: 16, fontSize: 16 }}>Pay once, own it forever. Optional Care Plan ($150/mo) to host & keep improving.</p>
        </Reveal>
        <div className="neo-3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18, marginTop: 52, alignItems: "stretch" }}>
          {PKG.map((p, i) => (
            <Reveal key={i} delay={i * 0.08} style={{ display: "flex" }}>
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18, padding: 30, borderRadius: 22, boxSizing: "border-box",
                background: p.best ? NYEL : "#111", color: p.best ? INK : "#fff", border: p.best ? "none" : "1px solid #262626", position: "relative" }}>
                {p.best && <span style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: INK, color: NYEL, fontSize: 11, fontWeight: 700, padding: "5px 14px", borderRadius: 999, textTransform: "uppercase", letterSpacing: ".12em" }}>Most popular</span>}
                <h3 style={{ fontFamily: DISPLAY, fontSize: 22, margin: 0 }}>{p.n}</h3>
                <div style={{ fontFamily: COND, fontSize: 56, lineHeight: 1, letterSpacing: "-0.01em" }}>{p.p}<span style={{ fontFamily: "var(--neo-body)", fontSize: 14, fontWeight: 500, opacity: .6 }}> once</span></div>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 11, flex: 1 }}>
                  {p.f.map((f) => <li key={f} style={{ fontSize: 14.5, display: "flex", gap: 10, alignItems: "flex-start", color: p.best ? "rgba(0,0,0,.8)" : "rgba(255,255,255,.8)" }}><span style={{ fontWeight: 800 }}>✓</span>{f}</li>)}
                </ul>
                <NeoBtn dark={!p.best}>Start {p.n}</NeoBtn>
              </div>
            </Reveal>
          ))}
        </div>
        <p style={{ textAlign: "center", color: "rgba(255,255,255,.4)", fontSize: 13, marginTop: 24 }}>Prices in USD · placeholder figures — swap in your real numbers.</p>
      </div>
    </section>
  );
}

/* ---------- proof ---------- */
const STATS = [["92", "%", "peak mobile conversion"], ["42", "%", "more qualified leads", "+"], ["67", "%", "course completions", "+"], ["14", "", "days to launch", "<", " days"]];
function Proof() {
  return (
    <section style={{ background: PAPER, color: INK }}>
      <div className="neo-3" style={{ maxWidth: 1160, margin: "0 auto", padding: "clamp(56px,7vw,96px) 28px", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
        {STATS.map((s, i) => (
          <Reveal key={i} delay={i * 0.08}>
            <div style={{ borderTop: "3px solid " + INK, paddingTop: 18 }}>
              <div style={{ fontFamily: COND, fontSize: "clamp(3rem,6vw,5rem)", lineHeight: 0.9, letterSpacing: "-0.02em" }}>
                <CountUp to={parseInt(s[0])} prefix={s[3] || ""} suffix={(s[4] || s[1])} />
              </div>
              <div style={{ fontSize: 14, color: "rgba(0,0,0,.6)", marginTop: 10 }}>{s[2]}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- work gallery ---------- */
const WORK = [
  { img: IMG.lotus, screenshot: "/projects/overlay-lotus.webp", name: "Lotus Pro Services", cat: "Professional services", tag: "+42% leads" },
  { img: IMG.simply, screenshot: "/projects/overlay-simply.webp", name: "Simply Mortgage", cat: "Financial services", tag: "+38% enquiries" },
  { img: IMG.sproutly, screenshot: "/projects/overlay-sproutly.webp", name: "Sproutly", cat: "Online course", tag: "92% mobile conv." },
  { img: IMG.midori, screenshot: "/projects/overlay-midori.webp", name: "Midori Agency", cat: "Design & development", tag: "95+ PageSpeed" },
  { img: IMG.academy, screenshot: "/projects/overlay-guidancewelfare.webp", name: "Guidance Welfare Foundation", cat: "EdTech platform", tag: "100+ active learners" },
  { img: IMG.scale, screenshot: "/projects/overlay-mittal.webp", name: "Nishoo Mittal", cat: "Financial services", tag: "MDRT Galaxy Member" },
  { img: IMG.philosopher, screenshot: "/projects/overlay-care4brain.webp", name: "Care4Brain", cat: "Medical platform", tag: "+67% completions" },
  { img: IMG.theater, screenshot: "/projects/overlay-dubbby.webp", name: "Dubbby", cat: "SaaS Platform", tag: "+54% trial signups" },
  { img: IMG.scribe, screenshot: "/projects/overlay-blogport.webp", name: "BlogSquirrel", cat: "SaaS Platform", tag: "+40% retention" },
];
function Work() {
  return (
    <section id="work" style={{ background: INK, color: "#fff" }}>
      <div style={{ maxWidth: 1160, margin: "0 auto", padding: "clamp(64px,9vw,120px) 28px" }}>
        <Reveal>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 20 }}>
            <div>
              <Kicker on="#fff">Selected work</Kicker>
              <h2 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(2.2rem,5vw,4.4rem)", lineHeight: 0.92, margin: 0 }}>Proof, not<br />promises.</h2>
            </div>
            <p style={{ maxWidth: 340, color: "rgba(255,255,255,.6)", fontSize: 15.5, lineHeight: 1.6, margin: 0 }}>A few recent builds. Every one engineered around a single number that matters to the business.</p>
          </div>
        </Reveal>
        <div className="neo-3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18, marginTop: 48 }}>
          {WORK.map((w, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <a href={SITE.Work} style={{ textDecoration: "none", color: "inherit", display: "block" }}>
                <div className="neo-work-card" style={{ borderRadius: 20, overflow: "hidden", border: "1px solid #262626", background: "#111", transition: "transform .3s, border-color .3s" }}>
                  <div className="neo-halftone" style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden" }}>
                    <img src={w.img} alt="" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    <img src={w.screenshot} alt={w.name} loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none", transform: "scale(1.3)" }} />
                    <span style={{ position: "absolute", top: 14, left: 14, background: NYEL, color: INK, fontSize: 12, fontWeight: 700, padding: "5px 12px", borderRadius: 999, textTransform: "uppercase", letterSpacing: ".08em", zIndex: 10 }}>{w.tag}</span>
                  </div>
                  <div style={{ padding: "20px 20px 24px" }}>
                    <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: ".14em", color: "rgba(255,255,255,.45)" }}>{w.cat}</div>
                    <h3 style={{ fontFamily: DISPLAY, fontSize: 20, margin: "10px 0 0", lineHeight: 1.05 }}>{w.name}</h3>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- wall of love ---------- */
const LOVE = [
  { q: "Our new site paid for itself in the first month. Leads started the week we launched.", n: "Kashif R.", r: "Founder, Simply Mortgage", i: "K" },
  { q: "Finally a site that converts on mobile. 92% of our sign-ups now come from phones.", n: "Olivia M.", r: "Founder, Sproutly", i: "O" },
  { q: "Direct, fast, no agency fluff. I spoke to the person actually building it the whole time.", n: "Nishoo M.", r: "MDRT, Financial Planner", i: "N" },
  { q: "Course completions jumped 67%. The redesign made the whole funnel finally make sense.", n: "Care4Brain", r: "EdTech", i: "C" },
  { q: "Looked like a $20k agency build for a fraction of it — delivered in under two weeks.", n: "Guidance Welfare", r: "Non-profit", i: "G" },
  { q: "Worth every dollar. Our brand finally looks as serious as we are.", n: "Lotus Pro", r: "Consulting", i: "L" },
];
function WallOfLove() {
  const [dot, setDot] = useState(0);
  const onWallScroll = (e) => {
    const el = e.currentTarget;
    const i = Array.from(el.children).findIndex((c) => c.offsetLeft + c.offsetWidth / 2 > el.scrollLeft + el.clientWidth / 2);
    setDot(Math.max(0, i));
  };
  return (
    <section style={{ background: PAPER, color: INK }}>
      <div style={{ maxWidth: 1160, margin: "0 auto", padding: "clamp(64px,9vw,120px) 28px" }}>
        <Reveal style={{ textAlign: "center" }}>
          <Kicker>Wall of love</Kicker>
          <h2 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(2.2rem,5vw,4.4rem)", lineHeight: 0.92, margin: 0 }}>Clients who'd hire us again.</h2>
        </Reveal>
        <div className="neo-wall" onScroll={onWallScroll} style={{ columnCount: 3, columnGap: 18, marginTop: 48 }}>
          {LOVE.map((t, i) => (
            <Reveal key={i} delay={(i % 3) * 0.06} style={{ breakInside: "avoid", marginBottom: 18 }}>
              <div style={{ background: "#fff", border: "1px solid rgba(0,0,0,.1)", borderRadius: 18, padding: 24 }}>
                <div style={{ color: NYEL, WebkitTextStroke: "0.5px rgba(0,0,0,.3)", fontSize: 16, letterSpacing: 2, marginBottom: 12 }}>★★★★★</div>
                <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "rgba(0,0,0,.85)" }}>"{t.q}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 18 }}>
                  <div style={{ width: 40, height: 40, borderRadius: "50%", background: INK, color: NYEL, display: "grid", placeContent: "center", fontFamily: DISPLAY, fontSize: 16 }}>{t.i}</div>
                  <div><div style={{ fontSize: 14, fontWeight: 700 }}>{t.n}</div><div style={{ fontSize: 12.5, color: "rgba(0,0,0,.55)" }}>{t.r}</div></div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="neo-wall-dots" style={{ gap: 8, justifyContent: "center", marginTop: 18 }}>
          {LOVE.map((t, i) => (
            <span key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: dot === i ? NYEL : "rgba(0,0,0,.18)", transition: "background .3s", display: "block" }} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- contact ---------- */
function Contact() {
  const [f, setF] = useState({ name: "", email: "", url: "", msg: "" });
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const inputStyle = { width: "100%", boxSizing: "border-box", height: 52, borderRadius: 12, border: "1px solid rgba(255,255,255,.2)", background: "rgba(0,0,0,.4)", color: "#fff", padding: "0 18px", fontFamily: "var(--neo-body)", fontSize: 15, outline: "none" };
  return (
    <section id="contact" className="neo-halftone neo-grain" style={{ position: "relative", overflow: "hidden", background: INK, color: "#fff" }}>
      <img src={IMG.figure} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: .5 }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,.85), rgba(0,0,0,.7))" }} />
      <div className="neo-2" style={{ position: "relative", zIndex: 3, maxWidth: 1160, margin: "0 auto", padding: "clamp(64px,9vw,120px) 28px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }}>
        <Reveal>
          <div>
            <Kicker on="#fff">Let's build it</Kicker>
            <h2 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(2.4rem,5.5vw,5rem)", lineHeight: 0.9, letterSpacing: "-0.01em", margin: 0 }}>
              Your best<br />closer is one<br /><span style={{ color: NYEL }}>call away.</span>
            </h2>
            <p style={{ maxWidth: 420, marginTop: 24, fontSize: 16.5, lineHeight: 1.6, color: "rgba(255,255,255,.75)" }}>
              Book a free 20-minute intro call, or send the form and I'll reply within 24 hours with a conversion blueprint for your site.
            </p>
            <div style={{ marginTop: 30, display: "flex", flexWrap: "wrap", gap: 12 }}>
              <NeoBtn big href={CAL_LINK}>Book a 15-min call &rarr;</NeoBtn>
              <NeoBtn dark big href="mailto:hello@withkiiro.com">hello@withkiiro.com</NeoBtn>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.12}>
          <form onSubmit={async (e) => { e.preventDefault(); setSent(true); try { await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, source: "home-audit" }) }); } catch (err) { console.error(err); } }}
            style={{ background: "rgba(15,15,15,0.75)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", border: "1px solid rgba(255,255,255,.14)", borderRadius: 22, padding: 28, display: "grid", gap: 14 }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "32px 8px" }}>
                <div style={{ fontFamily: DISPLAY, fontSize: 26, color: NYEL, marginBottom: 10 }}>Got it.</div>
                <p style={{ color: "rgba(255,255,255,.75)", fontSize: 15, margin: 0 }}>Thanks {f.name || "there"} — I'll be in touch within 24 hours. Prefer to talk now? <a href={CAL_LINK} style={{ color: NYEL }}>Grab a slot</a>.</p>
              </div>
            ) : (
              <>
                <div style={{ fontFamily: DISPLAY, fontSize: 18 }}>Get your free audit</div>
                <input required placeholder="Your name" value={f.name} onChange={set("name")} style={inputStyle} />
                <input required type="email" placeholder="Email" value={f.email} onChange={set("email")} style={inputStyle} />
                <input placeholder="Website URL (optional)" value={f.url} onChange={set("url")} style={inputStyle} />
                <textarea placeholder="What are you looking to build?" value={f.msg} onChange={set("msg")} rows={3}
                  style={{ ...inputStyle, height: "auto", padding: "14px 18px", resize: "vertical", lineHeight: 1.5 }} />
                <button type="submit" style={{ height: 54, borderRadius: 999, border: "none", background: NYEL, color: INK, fontFamily: "var(--neo-body)", fontWeight: 700, fontSize: 16, cursor: "pointer" }}>Send it →</button>
                <p style={{ margin: 0, textAlign: "center", fontSize: 12.5, color: "rgba(255,255,255,.5)" }}>No spam. A real reply within 24 hours.</p>
              </>
            )}
          </form>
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
            <p style={{ color: "rgba(255,255,255,.6)", fontSize: 14, maxWidth: 280, lineHeight: 1.6, margin: 0 }}>Websites, sculpted to sell. One flat fee. Delivered in 7–14 days.</p>
            <a href="mailto:hello@withkiiro.com" style={{ display: "inline-block", marginTop: 16, color: NYEL, fontWeight: 700, textDecoration: "none" }}>hello@withkiiro.com</a>
          </div>
          {[["Explore", [["Work", SITE.Work], ["Services", SITE.Services], ["Journal", SITE.Journal], ["Pricing", SITE.Pricing]]], ["Studio", [["About", SITE.Studio], ["Contact", SITE.Contact], ["Book a call", CAL_LINK]]]].map(([h, ls]) => (
            <div key={h}>
              <div style={{ textTransform: "uppercase", letterSpacing: ".14em", fontSize: 12, color: "rgba(255,255,255,.5)", marginBottom: 14, fontWeight: 700 }}>{h}</div>
              <nav style={{ display: "grid", gap: 10 }}>{ls.map(([l, href]) => <a key={l} href={href} style={{ color: "rgba(255,255,255,.75)", fontSize: 14, textDecoration: "none" }}>{l}</a>)}</nav>
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,.1)", marginTop: 44, paddingTop: 22, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10, color: "rgba(255,255,255,.4)", fontSize: 12 }}>
          <span>© 2026 withkiiro.com</span><span>Sculpted in the studio, not the assembly line.</span>
        </div>
      </div>
    </footer>
  );
}

function Neo() {
  return (
    <div>
      <Nav /><Hero /><Manifesto /><Services /><Band /><Work /><Packages /><Proof /><WallOfLove /><Contact /><Footer />
    </div>
  );
}
export default Neo;
