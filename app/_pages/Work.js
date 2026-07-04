"use client";
import React from "react";
// Kiiro — Neoclassical portfolio. Work index grid + rich inner case-study pages.
const { useState, useRef, useEffect } = React;

const PAPER = "#F3EFE6", INK = "#0A0A0A", NYEL = "#FFE500";
const DISPLAY = "var(--neo-display)";
const COND = "var(--neo-cond)";
const CAL_LINK = "https://cal.com/abdullahsaeed/15min?user=abdullahsaeed";
const SITE = { Home: "/", Services: "/services", Work: "/work", Journal: "/blog", Pricing: "/pricing", Contact: "/contact", Studio: "/about" };
const NAVI = ["Services", "Work", "Journal", "Pricing", "Contact"];
const A = (n) => "/imagery/" + n;

/* ---------- motion ---------- */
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
function CountUp({ to, prefix = "", suffix = "", dur = 1500 }) {
  const [ref, s] = useInView(0.4); const [v, setV] = useState(0); const d = useRef(false);
  useEffect(() => {
    if (!s || d.current) return; d.current = true; const t0 = performance.now();
    const tick = (n) => { const p = Math.min((n - t0) / dur, 1); setV(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }, [s]);
  return <span ref={ref}>{prefix}{v}{suffix}</span>;
}

/* ---------- content ---------- */
const PROJECTS = [
  {
    id: "lotus-pro",
    name: "Lotus Pro Services",
    cat: "Professional services",
    year: "2026",
    tag: "+42% leads",
    cover: A("neo-villa.png"),
    summary: "A trust-first rebuild that turned a quiet brochure site into the firm's top source of qualified enquiries.",
    services: ["Conversion Website", "Brand Identity", "Copywriting"],
    scope: "8-page site · 12 days",
    metrics: [{ to: 42, prefix: "+", suffix: "%", l: "qualified leads" }, { to: 2, prefix: "", suffix: "x", l: "time on page" }, { to: 12, prefix: "", suffix: " days", l: "to launch" }],
    challenge: "Lotus Pro had a strong reputation offline and almost nothing to show for it online. Their old site listed services but gave visitors no reason to trust them and no obvious next step. Enquiries came from referrals, never the website.",
    approach: [
      "Led every page with the client's outcome, not the service name.",
      "Built a clear service ladder with transparent, tiered pricing.",
      "Added proof — named results and testimonials — right beside each ask.",
      "Designed one unmistakable primary action per screen: book a consult.",
    ],
    outcome: "Within six weeks the site became the firm's number-one enquiry channel. Qualified leads rose 42% and the average visitor spent twice as long on key pages.",
    quote: { c: "Our new site paid for itself in the first month. Leads started the week we launched.", n: "Kashif R.", r: "Founder, Lotus Pro" },
    gallery: [A("work-valley-cabin.png"), A("work-hill-clouds.png")],
  },
  {
    id: "simply-mortgage",
    name: "Simply Mortgage",
    cat: "Financial services",
    year: "2026",
    tag: "+38% enquiries",
    cover: A("neo-bridge.png"),
    summary: "A lead-generation site for a mortgage advisor, engineered around one action: book a rate review.",
    services: ["Conversion Website", "Google Ads", "Analytics"],
    scope: "6-page site · 10 days",
    metrics: [{ to: 38, prefix: "+", suffix: "%", l: "enquiries" }, { to: 51, prefix: "-", suffix: "%", l: "cost per lead" }, { to: 10, prefix: "", suffix: " days", l: "to launch" }],
    challenge: "Simply Mortgage was spending on ads that sent people to a generic homepage. Clicks came in, leads didn't. The page couldn't carry the promise the ad made.",
    approach: [
      "Matched the landing page headline to each ad's promise.",
      "Cut the path to a single action: book a free rate review.",
      "Added a trust row — regulation, reviews, real numbers — above the fold.",
      "Wired up analytics so every campaign's true cost-per-lead was visible.",
    ],
    outcome: "Enquiries climbed 38% while cost per lead fell by half, because the same ad spend finally landed on a page built to close.",
    quote: { c: "Direct, fast, no agency fluff. I spoke to the person actually building it the whole time.", n: "Nishoo M.", r: "MDRT, Financial Planner" },
    gallery: [A("work-figure-panels.png"), A("work-valley-cabin-2.png")],
  },
  {
    id: "sproutly",
    name: "Sproutly",
    cat: "Online course",
    year: "2026",
    tag: "92% mobile conv.",
    cover: A("neo-coast.png"),
    summary: "A mobile-first course platform that converts social followers into paying students on their phones.",
    services: ["Conversion Website", "Brand Identity", "Quick-Commerce"],
    scope: "Course hub · 14 days",
    metrics: [{ to: 92, prefix: "", suffix: "%", l: "mobile conversion" }, { to: 3, prefix: "", suffix: "x", l: "checkout rate" }, { to: 14, prefix: "", suffix: " days", l: "to launch" }],
    challenge: "Sproutly's audience lived on their phones, but the old site was built for desktop. Followers who tapped a link bounced before they ever reached checkout.",
    approach: [
      "Designed the entire funnel mobile-first, thumb to checkout.",
      "Compressed the path from social tap to enrolled in three screens.",
      "Rebuilt the brand to feel premium at small sizes.",
      "Added fast, native-feeling checkout with quick-commerce tooling.",
    ],
    outcome: "Mobile conversion hit a peak of 92% and checkout completion tripled — the funnel finally matched where the audience actually was.",
    quote: { c: "Finally a site that converts on mobile. 92% of our sign-ups now come from phones.", n: "Olivia M.", r: "Founder, Sproutly" },
    gallery: [A("work-hill-clouds.png"), A("work-redwoods-rainbow.png")],
  },
];

/* ---------- chrome ---------- */
function Nav({ onHome }) {
  return (
    <div style={{ position: "sticky", top: 0, zIndex: 60, background: "rgba(10,10,10,0.82)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", height: 62, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <a href={SITE.Home} style={{ fontFamily: DISPLAY, fontSize: 19, color: "#fff", textDecoration: "none", letterSpacing: "-.01em" }}>KIIRO<span style={{ color: NYEL }}>.</span></a>
        <nav className="neo-nav" style={{ display: "flex", gap: 6 }}>
          {NAVI.map((n) => <a key={n} href={SITE[n]} style={{ padding: "8px 12px", fontSize: 14, color: n === "Work" ? NYEL : "rgba(255,255,255,.7)", textDecoration: "none" }}>{n}</a>)}
        </nav>
        <a href={CAL_LINK} style={{ background: NYEL, color: INK, fontWeight: 700, fontSize: 14, padding: "10px 18px", borderRadius: 999, textDecoration: "none" }}>Book a call</a>
      </div>
    </div>
  );
}
function CalCta() {
  return (
    <section style={{ background: NYEL, color: INK }}>
      <div className="neo-2" style={{ maxWidth: 1100, margin: "0 auto", padding: "clamp(56px,7vw,96px) 24px", display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 40, alignItems: "center" }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: ".28em", color: "rgba(0,0,0,.5)", marginBottom: 16 }}>Your project next</div>
          <h2 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(2rem,4.5vw,3.6rem)", lineHeight: 0.92, margin: 0 }}>Let's make yours<br />the next case study.</h2>
          <p style={{ maxWidth: 420, marginTop: 18, fontSize: 16, lineHeight: 1.6, color: "rgba(0,0,0,.72)" }}>Free 15-minute intro call. Bring your site — you'll leave with a concrete plan to convert more of your traffic.</p>
        </div>
        <div><a href={CAL_LINK} style={{ display: "inline-flex", alignItems: "center", gap: 10, background: INK, color: "#fff", fontWeight: 700, fontSize: 16, padding: "18px 30px", borderRadius: 999, textDecoration: "none" }}>Book a 15-min call &rarr;</a></div>
      </div>
    </section>
  );
}
function Footer({ onHome }) {
  return (
    <footer style={{ background: INK, color: "#fff", padding: "56px 24px 40px", borderTop: "1px solid rgba(255,255,255,.08)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 24, alignItems: "flex-end" }}>
        <div>
          <div style={{ fontFamily: DISPLAY, fontSize: 30 }}>KIIRO<span style={{ color: NYEL }}>.</span></div>
          <p style={{ color: "rgba(255,255,255,.55)", fontSize: 14, maxWidth: 300, marginTop: 12, lineHeight: 1.6 }}>Websites, sculpted to sell. Selected work from the studio.</p>
        </div>
        <div style={{ display: "flex", gap: 24, fontSize: 14 }}>
          <a href={SITE.Home} style={{ color: "rgba(255,255,255,.75)", textDecoration: "none" }}>Home</a>
          <a href={CAL_LINK} style={{ color: "rgba(255,255,255,.75)", textDecoration: "none" }}>Book a call</a>
          <a href="mailto:hello@withkiiro.com" style={{ color: NYEL, textDecoration: "none", fontWeight: 600 }}>hello@withkiiro.com</a>
        </div>
      </div>
      <div style={{ maxWidth: 1100, margin: "36px auto 0", paddingTop: 20, borderTop: "1px solid rgba(255,255,255,.08)", color: "rgba(255,255,255,.4)", fontSize: 12 }}>© 2026 withkiiro.com</div>
    </footer>
  );
}

/* ---------- project card ---------- */
function ProjectCard({ p, onOpen, big }) {
  const [h, setH] = useState(false);
  return (
    <a href={"#" + p.id} onClick={(e) => { e.preventDefault(); onOpen(p); }} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ textDecoration: "none", color: "inherit", display: "block", height: "100%" }}>
      <div style={{ borderRadius: 20, overflow: "hidden", border: "1px solid #262626", background: "#111", height: "100%", transition: "transform .3s, border-color .3s", transform: h ? "translateY(-5px)" : "none", borderColor: h ? "rgba(255,229,0,.5)" : "#262626" }}>
        <div className="neo-halftone" style={{ position: "relative", aspectRatio: big ? "16/9" : "4/3", overflow: "hidden" }}>
          <img src={p.cover} alt={p.name} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform .5s", transform: h ? "scale(1.04)" : "none" }} />
          <span style={{ position: "absolute", top: 14, left: 14, background: NYEL, color: INK, fontSize: 12, fontWeight: 700, padding: "5px 12px", borderRadius: 999, textTransform: "uppercase", letterSpacing: ".08em" }}>{p.tag}</span>
        </div>
        <div style={{ padding: big ? "26px 28px 30px" : "20px 20px 24px" }}>
          <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: ".14em", color: "rgba(255,255,255,.45)" }}>{p.cat} &middot; {p.year}</div>
          <h3 style={{ fontFamily: DISPLAY, fontSize: big ? 26 : 19, margin: "10px 0 0", lineHeight: 1.1 }}>{p.name}</h3>
          <p style={{ color: "rgba(255,255,255,.6)", fontSize: big ? 15.5 : 14.5, lineHeight: 1.55, margin: "12px 0 16px" }}>{p.summary}</p>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8, color: NYEL, fontWeight: 600, fontSize: 14 }}>View case study &rarr;</span>
        </div>
      </div>
    </a>
  );
}

/* ---------- index view ---------- */
function Index({ onOpen }) {
  const [feat, ...rest] = PROJECTS;
  return (
    <div>
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "clamp(48px,7vw,90px) 24px 30px" }}>
        <Reveal>
          <div style={{ fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: ".28em", color: "rgba(255,255,255,.5)", marginBottom: 18 }}>Selected work</div>
          <h1 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(2.6rem,8vw,6rem)", lineHeight: 0.86, letterSpacing: "-0.01em", margin: 0 }}>
            Proof, not<br /><span style={{ color: NYEL }}>promises.</span>
          </h1>
          <p style={{ maxWidth: 560, marginTop: 22, fontSize: 17, lineHeight: 1.6, color: "rgba(255,255,255,.7)" }}>
            Every build starts with a single number the business cares about — then earns it. Here's a look behind a few of them.
          </p>
          <div style={{ display: "flex", gap: 34, marginTop: 34, flexWrap: "wrap" }}>
            {[["15", "projects shipped"], ["7-14", "days to launch"], ["5.0", "average rating"]].map(([n, l], i) => (
              <div key={i}><div style={{ fontFamily: COND, fontSize: 40, lineHeight: 1, color: NYEL }}>{n}</div><div style={{ color: "rgba(255,255,255,.55)", fontSize: 13, marginTop: 6 }}>{l}</div></div>
            ))}
          </div>
        </Reveal>
      </section>

      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "16px 24px" }}>
        <Reveal><ProjectCard p={feat} onOpen={onOpen} big /></Reveal>
      </section>

      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "18px 24px 90px" }}>
        <div className="neo-3" style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 18 }}>
          {rest.map((p, i) => <Reveal key={p.id} delay={(i % 2) * 0.08} style={{ display: "flex" }}><ProjectCard p={p} onOpen={onOpen} /></Reveal>)}
        </div>
      </section>

      <CalCta />
    </div>
  );
}

/* ---------- case study view ---------- */
function CaseStudy({ p, onHome, onOpen }) {
  useEffect(() => { window.scrollTo(0, 0); }, [p.id]);
  const idx = PROJECTS.findIndex((x) => x.id === p.id);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  return (
    <div>
      {/* hero */}
      <section className="neo-halftone neo-grain" style={{ position: "relative", minHeight: "72vh", display: "flex", alignItems: "flex-end", overflow: "hidden" }}>
        <img src={p.cover} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,.5), rgba(0,0,0,.3) 40%, rgba(0,0,0,.95))" }} />
        <div style={{ position: "relative", zIndex: 3, maxWidth: 1100, margin: "0 auto", padding: "0 24px 56px", width: "100%" }}>
          <a href="#" onClick={(e) => { e.preventDefault(); onHome(); }} style={{ display: "inline-flex", alignItems: "center", gap: 8, color: NYEL, fontWeight: 600, fontSize: 14, textDecoration: "none", marginBottom: 20 }}>&larr; All work</a>
          <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 16, flexWrap: "wrap" }}>
            <span style={{ background: NYEL, color: INK, fontSize: 11, fontWeight: 700, padding: "5px 11px", borderRadius: 999, textTransform: "uppercase", letterSpacing: ".08em" }}>{p.tag}</span>
            <span style={{ color: "rgba(255,255,255,.7)", fontSize: 13, textTransform: "uppercase", letterSpacing: ".1em" }}>{p.cat} &middot; {p.year}</span>
          </div>
          <h1 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(2.6rem,7vw,6rem)", lineHeight: 0.88, letterSpacing: "-0.01em", margin: 0, color: "#fff" }}>{p.name}</h1>
          <p style={{ color: "rgba(255,255,255,.82)", fontSize: "clamp(1.05rem,1.6vw,1.35rem)", lineHeight: 1.55, margin: "18px 0 0", maxWidth: 620 }}>{p.summary}</p>
        </div>
      </section>

      {/* meta bar */}
      <section style={{ background: INK, borderBottom: "1px solid rgba(255,255,255,.08)" }}>
        <div className="neo-3" style={{ maxWidth: 1100, margin: "0 auto", padding: "28px 24px", display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
          <div><div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: ".18em", color: "rgba(255,255,255,.4)", marginBottom: 8 }}>Services</div><div style={{ fontSize: 15, color: "#fff", lineHeight: 1.5 }}>{p.services.join(" · ")}</div></div>
          <div><div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: ".18em", color: "rgba(255,255,255,.4)", marginBottom: 8 }}>Scope</div><div style={{ fontSize: 15, color: "#fff" }}>{p.scope}</div></div>
          <div><div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: ".18em", color: "rgba(255,255,255,.4)", marginBottom: 8 }}>Year</div><div style={{ fontSize: 15, color: "#fff" }}>{p.year}</div></div>
        </div>
      </section>

      {/* metrics */}
      <section style={{ background: NYEL, color: INK }}>
        <div className="neo-3" style={{ maxWidth: 1100, margin: "0 auto", padding: "clamp(48px,6vw,80px) 24px", display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
          {p.metrics.map((m, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div style={{ borderTop: "3px solid " + INK, paddingTop: 16 }}>
                <div style={{ fontFamily: COND, fontSize: "clamp(3rem,6vw,5rem)", lineHeight: 0.9, letterSpacing: "-0.02em" }}><CountUp to={m.to} prefix={m.prefix} suffix={m.suffix} /></div>
                <div style={{ fontSize: 14, color: "rgba(0,0,0,.65)", marginTop: 8 }}>{m.l}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* narrative on paper */}
      <section style={{ background: PAPER, color: INK }}>
        <div style={{ maxWidth: 760, margin: "0 auto", padding: "clamp(56px,8vw,100px) 24px", fontSize: "clamp(1.05rem,1.3vw,1.2rem)", lineHeight: 1.75 }}>
          <Reveal>
            <h2 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(1.6rem,3vw,2.4rem)", lineHeight: 1, margin: "0 0 18px" }}>The challenge</h2>
            <p style={{ margin: "0 0 40px" }}>{p.challenge}</p>
            <h2 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(1.6rem,3vw,2.4rem)", lineHeight: 1, margin: "0 0 18px" }}>The approach</h2>
            <ul style={{ margin: "0 0 40px", padding: 0, listStyle: "none", display: "grid", gap: 14 }}>
              {p.approach.map((a, i) => (
                <li key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <span style={{ flexShrink: 0, width: 26, height: 26, borderRadius: 999, background: INK, color: NYEL, display: "grid", placeContent: "center", fontFamily: COND, fontSize: 13, marginTop: 2 }}>{i + 1}</span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
            <h2 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(1.6rem,3vw,2.4rem)", lineHeight: 1, margin: "0 0 18px" }}>The outcome</h2>
            <p style={{ margin: 0 }}>{p.outcome}</p>
          </Reveal>
        </div>
      </section>

      {/* gallery */}
      <section style={{ background: INK }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "clamp(40px,6vw,80px) 24px", display: "grid", gap: 18 }}>
          {p.gallery.map((g, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <div className="neo-halftone" style={{ position: "relative", borderRadius: 18, overflow: "hidden", border: "1px solid #262626", aspectRatio: "16/9" }}>
                <img src={g} alt="" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* quote */}
      <section style={{ background: PAPER, color: INK }}>
        <div style={{ maxWidth: 860, margin: "0 auto", padding: "clamp(56px,8vw,100px) 24px", textAlign: "center" }}>
          <Reveal>
            <div style={{ color: NYEL, WebkitTextStroke: "0.75px rgba(0,0,0,.4)", fontSize: 20, letterSpacing: 3, marginBottom: 20 }}>★★★★★</div>
            <blockquote style={{ margin: 0, fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(1.6rem,3.6vw,2.8rem)", lineHeight: 1.05, letterSpacing: "-0.01em" }}>"{p.quote.c}"</blockquote>
            <div style={{ marginTop: 24, fontSize: 15 }}><strong>{p.quote.n}</strong> <span style={{ color: "rgba(0,0,0,.55)" }}>— {p.quote.r}</span></div>
          </Reveal>
        </div>
      </section>

      {/* next project */}
      <section style={{ background: INK }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "clamp(40px,5vw,70px) 24px" }}>
          <div style={{ fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: ".28em", color: "rgba(255,255,255,.5)", marginBottom: 20 }}>Next project</div>
          <a href={"#" + next.id} onClick={(e) => { e.preventDefault(); onOpen(next); }} style={{ textDecoration: "none", color: "inherit" }}>
            <div className="neo-halftone neo-nextcard" style={{ position: "relative", borderRadius: 20, overflow: "hidden", minHeight: 240, display: "flex", alignItems: "flex-end", border: "1px solid #262626" }}>
              <img src={next.cover} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,.2), rgba(0,0,0,.85))" }} />
              <div style={{ position: "relative", padding: "clamp(24px,4vw,40px)" }}>
                <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: ".14em", color: "rgba(255,255,255,.6)" }}>{next.cat}</div>
                <div style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(1.8rem,4vw,3rem)", lineHeight: 0.95, marginTop: 8 }}>{next.name} <span style={{ color: NYEL }}>&rarr;</span></div>
              </div>
            </div>
          </a>
        </div>
      </section>

      <CalCta />
    </div>
  );
}

function Work() {
  const [active, setActive] = useState(null);
  const home = () => setActive(null);
  return (
    <div>
      <Nav onHome={home} />
      {active ? <CaseStudy p={active} onHome={home} onOpen={setActive} /> : <Index onOpen={setActive} />}
      <Footer onHome={home} />
    </div>
  );
}
export default Work;
