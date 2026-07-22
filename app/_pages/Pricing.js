"use client";
import React from "react";
import { Accordion } from "../_ds/Accordion";
// Kiiro — Neoclassical Pricing page.
const { useState, useRef, useEffect } = React;
const PAPER = "#F3EFE6", INK = "#0A0A0A", NYEL = "#FFE500";
const DISPLAY = "var(--neo-display)";
const COND = "var(--neo-cond)";
const CAL_LINK = "https://cal.com/abdullahsaeed/15min?user=abdullahsaeed";
const SITE = { Home: "/", Services: "/services", Work: "/work", Journal: "/blog", Pricing: "/pricing", Contact: "/contact", Studio: "/about" };
const NAVI = ["Services", "Work", "Journal", "Pricing", "Contact", "Studio"];
const A = (n) => "/imagery/" + n;

function useInView(th = 0.14) {
  const ref = useRef(null); const [s, set] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const inV = () => { const r = el.getBoundingClientRect(); return r.top < (innerHeight || 800) * 0.94 && r.bottom > 0; };
    if (inV()) { set(true); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (set(true), io.disconnect())), { threshold: th });
    io.observe(el);
    const on = () => inV() && (set(true), cl());
    addEventListener("scroll", on, { passive: true });
    const t = setTimeout(() => set(true), 1400);
    const cl = () => { io.disconnect(); removeEventListener("scroll", on); clearTimeout(t); };
    return cl;
  }, []);
  return [ref, s];
}
function Reveal({ children, delay = 0, y = 26, style = {} }) {
  const [ref, s] = useInView();
  return <div ref={ref} style={{ opacity: s ? 1 : 0, transform: s ? "none" : `translateY(${y}px)`, transition: `opacity .7s cubic-bezier(.2,.7,.2,1) ${delay}s, transform .7s cubic-bezier(.2,.7,.2,1) ${delay}s`, ...style }}>{children}</div>;
}

function Nav() {
  return (
    <div style={{ position: "sticky", top: 0, zIndex: 60, background: "rgba(10,10,10,0.82)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", height: 62, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <a href={SITE.Home} style={{ fontFamily: DISPLAY, fontSize: 19, color: "#fff", textDecoration: "none" }}>KIIRO<span style={{ color: NYEL }}>.</span></a>
        <nav className="neo-nav" style={{ display: "flex", gap: 6 }}>
          {NAVI.map((x) => <a key={x} href={SITE[x]} style={{ padding: "8px 12px", fontSize: 14, color: x === "Pricing" ? NYEL : "rgba(255,255,255,.7)", textDecoration: "none" }}>{x}</a>)}
        </nav>
        <a href={CAL_LINK} style={{ background: NYEL, color: INK, fontWeight: 700, fontSize: 14, padding: "10px 18px", borderRadius: 999, textDecoration: "none" }}>Book a call</a>
      </div>
    </div>
  );
}
function Footer() {
  return (
    <footer style={{ background: INK, color: "#fff", padding: "56px 24px 40px", borderTop: "1px solid rgba(255,255,255,.08)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 24, alignItems: "flex-end" }}>
        <div>
          <div style={{ fontFamily: DISPLAY, fontSize: 30 }}>KIIRO<span style={{ color: NYEL }}>.</span></div>
          <p style={{ color: "rgba(255,255,255,.55)", fontSize: 14, maxWidth: 300, marginTop: 12, lineHeight: 1.6 }}>Websites, sculpted to sell. Pay once, own it forever.</p>
        </div>
        <div style={{ display: "flex", gap: 24, fontSize: 14 }}>
          <a href={CAL_LINK} style={{ color: "rgba(255,255,255,.75)", textDecoration: "none" }}>Book a call</a>
          <a href="mailto:hello@withkiiro.com" style={{ color: NYEL, textDecoration: "none", fontWeight: 600 }}>hello@withkiiro.com</a>
        </div>
      </div>
      <div style={{ maxWidth: 1100, margin: "36px auto 0", paddingTop: 20, borderTop: "1px solid rgba(255,255,255,.08)", color: "rgba(255,255,255,.4)", fontSize: 12 }}>© 2026 withkiiro.com</div>
    </footer>
  );
}

const PKG = [
  { n: "Launch", p: "$900", best: false, for: "New businesses that need to look legit, fast.", f: ["1–5 page conversion site", "Copywriting included", "Mobile-first, sub-2s load", "On-page SEO foundations", "Live in 7 days", "30-day support"] },
  { n: "Growth", p: "$1,900", best: true, for: "Established businesses ready to generate leads.", f: ["Everything in Launch", "Up to 10 custom pages", "Lead capture & automations", "Advanced SEO + analytics", "Booking / CRM integration", "Live in 10–14 days"] },
  { n: "Signature", p: "$3,500", best: false, for: "Brands that want the whole package, bespoke.", f: ["Everything in Growth", "Full brand identity", "E-commerce / quick-commerce", "Conversion copy + strategy", "Priority build & support"] },
];
const ADDONS = [
  ["Brand identity", "$700+", "Logo, palette, type & guidelines."],
  ["Google Ads management", "$400/mo", "Campaigns pointed at a page that closes."],
  ["Social media marketing", "$500/mo", "On-brand content, managed."],
  ["Business setup", "$300+", "Workspace, email, domain & profile."],
  ["Quick-commerce store", "$1,200+", "Shopify storefront, ready for orders."],
  ["Care Plan", "$150/mo", "Hosting, updates & ongoing optimization."],
];
const CMP = [
  ["Typical price", "$900–$3,500 once", "$15,000+", "$500–$5,000"],
  ["Timeline", "7–14 days", "2–6 months", "Unpredictable"],
  ["Who does the work", "The founder", "Junior team", "One freelancer"],
  ["Built to convert", true, "Sometimes", false],
  ["You own it outright", true, "Sometimes", "Sometimes"],
  ["After-launch support", "Care Plan option", "Costly retainer", "Often gone"],
];
const FAQ = [
  { question: "Is it really a one-time fee?", answer: "Yes. You pay once and own your website outright — code, content, everything. The only optional recurring cost is the Care Plan ($150/mo) if you'd like hosting, maintenance, and ongoing optimization." },
  { question: "What's not included?", answer: "Third-party costs you'd own regardless — domain registration, premium plugins, ad spend, or paid stock. I'll always flag these upfront so there are no surprises." },
  { question: "Can I pay in installments?", answer: "Yes. Projects are typically split 50% to start and 50% at launch. For Signature, we can arrange three milestones." },
  { question: "What if my project is bigger than Signature?", answer: "Some builds (large stores, multi-brand, complex integrations) are quoted custom. Book a call and I'll scope it honestly." },
  { question: "Do prices include revisions?", answer: "Every package includes review rounds at each milestone so we stay aligned. Out-of-scope additions are quoted before any work starts." },
];

function Pricing() {
  const tier = (p, i) => (
    <Reveal key={p.n} delay={i * 0.08} style={{ display: "flex" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18, padding: 30, borderRadius: 22, boxSizing: "border-box", position: "relative",
        background: p.best ? NYEL : "#111", color: p.best ? INK : "#fff", border: p.best ? "none" : "1px solid #262626" }}>
        {p.best && <span style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: INK, color: NYEL, fontSize: 11, fontWeight: 700, padding: "5px 14px", borderRadius: 999, textTransform: "uppercase", letterSpacing: ".12em" }}>Most popular</span>}
        <div>
          <h3 style={{ fontFamily: DISPLAY, fontSize: 22, margin: 0 }}>{p.n}</h3>
          <p style={{ margin: "6px 0 0", fontSize: 14, color: p.best ? "rgba(0,0,0,.6)" : "rgba(255,255,255,.55)" }}>{p.for}</p>
        </div>
        <div style={{ fontFamily: COND, fontSize: 56, lineHeight: 1, letterSpacing: "-0.01em" }}>{p.p}<span style={{ fontFamily: "var(--neo-body)", fontSize: 14, fontWeight: 500, opacity: .6 }}> once</span></div>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 11, flex: 1 }}>
          {p.f.map((f) => <li key={f} style={{ fontSize: 14.5, display: "flex", gap: 10, alignItems: "flex-start", color: p.best ? "rgba(0,0,0,.8)" : "rgba(255,255,255,.8)" }}><span style={{ fontWeight: 800 }}>&#10003;</span>{f}</li>)}
        </ul>
        <a href={CAL_LINK} style={{ textAlign: "center", background: p.best ? INK : NYEL, color: p.best ? "#fff" : INK, fontWeight: 700, fontSize: 15, padding: "15px 24px", borderRadius: 999, textDecoration: "none" }}>Start {p.n}</a>
      </div>
    </Reveal>
  );
  const cell = (v) => v === true ? <span style={{ color: INK, fontWeight: 800 }}>&#10003;</span> : v === false ? <span style={{ color: "rgba(0,0,0,.35)" }}>&#10007;</span> : <span>{v}</span>;
  return (
    <div>
      <Nav />
      {/* hero */}
      <section style={{ background: INK, color: "#fff", textAlign: "center" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "clamp(56px,8vw,110px) 24px 24px" }}>
          <Reveal>
            <div style={{ fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: ".28em", color: "rgba(255,255,255,.5)", marginBottom: 18 }}>Simple, one-time pricing</div>
            <h1 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(2.6rem,7vw,6rem)", lineHeight: 0.88, letterSpacing: "-0.01em", margin: 0 }}>
              Pay once.<br /><span style={{ color: NYEL }}>Own it</span> forever.
            </h1>
            <p style={{ maxWidth: 560, margin: "22px auto 0", fontSize: 17, lineHeight: 1.6, color: "rgba(255,255,255,.72)" }}>
              No monthly ransom to keep your own website. One flat project fee, delivered in weeks — with an optional Care Plan only if you want ongoing help.
            </p>
          </Reveal>
        </div>
      </section>

      {/* packages */}
      <section style={{ background: INK }}>
        <div className="neo-3" style={{ maxWidth: 1120, margin: "0 auto", padding: "40px 24px 24px", display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, alignItems: "stretch" }}>
          {PKG.map(tier)}
        </div>
        <p style={{ textAlign: "center", color: "rgba(255,255,255,.4)", fontSize: 13, padding: "8px 24px 72px" }}>Prices in USD · placeholder figures — swap in your real numbers.</p>
      </section>

      {/* add-ons on paper */}
      <section style={{ background: PAPER, color: INK }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "clamp(56px,7vw,96px) 24px" }}>
          <Reveal><h2 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(1.8rem,4vw,3.2rem)", lineHeight: 0.95, margin: "0 0 12px" }}>Add-ons &amp; extras</h2>
          <p style={{ color: "rgba(0,0,0,.6)", fontSize: 16, margin: "0 0 40px", maxWidth: 520 }}>Layer the growth engine around your site whenever you're ready. Mix and match — no bundles required.</p></Reveal>
          <div className="neo-3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
            {ADDONS.map((a, i) => (
              <Reveal key={a[0]} delay={(i % 3) * 0.06}>
                <div style={{ background: "#fff", border: "1px solid rgba(0,0,0,.1)", borderRadius: 16, padding: 22, height: "100%", boxSizing: "border-box" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
                    <h3 style={{ fontFamily: DISPLAY, fontSize: 16, margin: 0 }}>{a[0]}</h3>
                    <span style={{ fontFamily: COND, fontSize: 22, color: INK, whiteSpace: "nowrap" }}>{a[1]}</span>
                  </div>
                  <p style={{ color: "rgba(0,0,0,.6)", fontSize: 14, lineHeight: 1.5, margin: "10px 0 0" }}>{a[2]}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* comparison */}
      <section style={{ background: NYEL, color: INK }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", padding: "clamp(56px,7vw,96px) 24px" }}>
          <Reveal style={{ textAlign: "center", marginBottom: 44 }}>
            <div style={{ fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: ".28em", color: "rgba(0,0,0,.5)", marginBottom: 14 }}>Kiiro vs the rest</div>
            <h2 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(2rem,4.5vw,3.6rem)", lineHeight: 0.95, margin: 0 }}>The sweet spot.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="neo-cmp">
              <div style={{ border: "2px solid " + INK, borderRadius: 18, overflow: "hidden", background: "rgba(255,255,255,.35)" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", borderBottom: "2px solid " + INK }}>
                  {["", "Kiiro", "Big agency", "Freelancer"].map((h, i) => (
                    <div key={i} style={{ padding: "16px", fontFamily: COND, fontSize: 15, textTransform: "uppercase", textAlign: i === 0 ? "left" : "center", background: i === 1 ? INK : "transparent", color: i === 1 ? NYEL : INK }}>{h}</div>
                  ))}
                </div>
                {CMP.map((row, ri) => (
                  <div key={ri} style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", borderBottom: ri < CMP.length - 1 ? "1px solid rgba(0,0,0,.15)" : "none" }}>
                    {row.map((v, ci) => (
                      <div key={ci} style={{ padding: "15px 16px", fontSize: 14.5, display: "flex", alignItems: "center", justifyContent: ci === 0 ? "flex-start" : "center", fontWeight: ci === 0 ? 700 : 400, background: ci === 1 ? "rgba(0,0,0,.06)" : "transparent", textAlign: "center" }}>{ci === 0 ? v : cell(v)}</div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ background: INK, color: "#fff" }}>
        <div style={{ maxWidth: 780, margin: "0 auto", padding: "clamp(56px,7vw,96px) 24px" }}>
          <Reveal style={{ textAlign: "center", marginBottom: 40 }}>
            <div style={{ fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: ".28em", color: "rgba(255,255,255,.5)", marginBottom: 14 }}>Pricing FAQ</div>
            <h2 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(2rem,4.5vw,3.6rem)", lineHeight: 0.95, margin: 0 }}>Good questions.</h2>
          </Reveal>
          <Reveal><Accordion items={FAQ} defaultOpen={0} /></Reveal>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: NYEL, color: INK }}>
        <div className="neo-2" style={{ maxWidth: 1100, margin: "0 auto", padding: "clamp(56px,7vw,96px) 24px", display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 40, alignItems: "center" }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: ".28em", color: "rgba(0,0,0,.5)", marginBottom: 16 }}>Still deciding?</div>
            <h2 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(2rem,4.5vw,3.6rem)", lineHeight: 0.92, margin: 0 }}>Let's price your<br />project properly.</h2>
            <p style={{ maxWidth: 420, marginTop: 18, fontSize: 16, lineHeight: 1.6, color: "rgba(0,0,0,.72)" }}>Free 15-minute call. Tell me the scope and I'll give you an honest, fixed number — no sales games.</p>
          </div>
          <div><a href={CAL_LINK} style={{ display: "inline-flex", alignItems: "center", gap: 10, background: INK, color: "#fff", fontWeight: 700, fontSize: 16, padding: "18px 30px", borderRadius: 999, textDecoration: "none" }}>Book a 15-min call &rarr;</a></div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
export default Pricing;
