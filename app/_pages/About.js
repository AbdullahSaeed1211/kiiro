"use client";
import React from "react";
// Kiiro — Neoclassical About / Studio page.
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
function CountUp({ to, prefix = "", suffix = "", dur = 1500 }) {
  const [ref, s] = useInView(0.4); const [v, setV] = useState(0); const d = useRef(false);
  useEffect(() => { if (!s || d.current) return; d.current = true; const t0 = performance.now();
    const tick = (n) => { const p = Math.min((n - t0) / dur, 1); setV(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick); }, [s]);
  return <span ref={ref}>{prefix}{v}{suffix}</span>;
}

function Nav() {
  return (
    <div style={{ position: "sticky", top: 0, zIndex: 60, background: "rgba(10,10,10,0.82)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", height: 62, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <a href={SITE.Home} style={{ fontFamily: DISPLAY, fontSize: 19, color: "#fff", textDecoration: "none" }}>KIIRO<span style={{ color: NYEL }}>.</span></a>
        <nav className="neo-nav" style={{ display: "flex", gap: 6 }}>
          {NAVI.map((x) => <a key={x} href={SITE[x]} style={{ padding: "8px 12px", fontSize: 14, color: "rgba(255,255,255,.7)", textDecoration: "none" }}>{x}</a>)}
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
          <div style={{ fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: ".28em", color: "rgba(0,0,0,.5)", marginBottom: 16 }}>Work with me directly</div>
          <h2 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(2rem,4.5vw,3.6rem)", lineHeight: 0.92, margin: 0 }}>No account managers.<br />Just the maker.</h2>
          <p style={{ maxWidth: 420, marginTop: 18, fontSize: 16, lineHeight: 1.6, color: "rgba(0,0,0,.72)" }}>Book a free 15-minute call and talk straight to the person who'll design and build your site.</p>
        </div>
        <div><a href={CAL_LINK} style={{ display: "inline-flex", alignItems: "center", gap: 10, background: INK, color: "#fff", fontWeight: 700, fontSize: 16, padding: "18px 30px", borderRadius: 999, textDecoration: "none" }}>Book a 15-min call &rarr;</a></div>
      </div>
    </section>
  );
}
function Footer() {
  return (
    <footer style={{ background: INK, color: "#fff", padding: "56px 24px 40px", borderTop: "1px solid rgba(255,255,255,.08)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 24, alignItems: "flex-end" }}>
        <div>
          <div style={{ fontFamily: DISPLAY, fontSize: 30 }}>KIIRO<span style={{ color: NYEL }}>.</span></div>
          <p style={{ color: "rgba(255,255,255,.55)", fontSize: 14, maxWidth: 300, marginTop: 12, lineHeight: 1.6 }}>Websites, sculpted to sell. A one-person studio with agency-grade craft.</p>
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

const PRINCIPLES = [
  ["Revenue over decoration", "Every choice is judged by whether it helps you sell. Pretty is a byproduct, never the point."],
  ["Senior hands, always", "No juniors, no outsourcing. The person you talk to is the person who builds it."],
  ["Speed is respect", "Your time and your momentum matter. Progress daily, live in weeks — not months."],
  ["Own what you buy", "Pay once, own it outright. No monthly ransom to keep your own website."],
];
const STATS = [["15", "+", "projects shipped"], ["100", "%", "senior work"], ["7", "-14 days", "to launch"]];

function About() {
  return (
    <div>
      <Nav />
      {/* hero */}
      <section className="neo-halftone neo-grain" style={{ position: "relative", minHeight: "72vh", display: "flex", alignItems: "flex-end", overflow: "hidden" }}>
        <img src={A("neo-figure-hill.webp")} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,.55), rgba(0,0,0,.25) 40%, rgba(0,0,0,.95))" }} />
        <div style={{ position: "relative", zIndex: 3, maxWidth: 1100, margin: "0 auto", padding: "0 24px 56px", width: "100%" }}>
          <Reveal>
            <div style={{ fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: ".28em", color: "rgba(255,255,255,.6)", marginBottom: 18 }}>The studio</div>
            <h1 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(2.6rem,7vw,6rem)", lineHeight: 0.88, letterSpacing: "-0.01em", margin: 0, color: "#fff" }}>
              Agency craft.<br /><span style={{ color: NYEL }}>One</span> set of hands.
            </h1>
            <p style={{ color: "rgba(255,255,255,.85)", fontSize: "clamp(1.1rem,1.6vw,1.4rem)", lineHeight: 1.55, margin: "22px 0 0", maxWidth: 620 }}>
              Kiiro is a studio of one, on purpose. You get the polish of an agency without the layers, the markup, or the wait.
            </p>
          </Reveal>
        </div>
      </section>

      {/* story on paper */}
      <section style={{ background: PAPER, color: INK }}>
        <div style={{ maxWidth: 760, margin: "0 auto", padding: "clamp(56px,8vw,100px) 24px", fontSize: "clamp(1.08rem,1.4vw,1.28rem)", lineHeight: 1.75 }}>
          <Reveal>
            <p style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(1.5rem,2.8vw,2.2rem)", lineHeight: 1.08, letterSpacing: "-0.01em", margin: "0 0 32px" }}>
              I started Kiiro because most websites are built to impress, not to earn.
            </p>
            <p style={{ margin: "0 0 22px" }}>Big agencies bury you under account managers and hand the actual work to juniors — then charge $15,000 and take six months. Freelancers are cheaper, but too often go quiet halfway through. Neither felt right for a business owner who just wants a site that brings in customers.</p>
            <p style={{ margin: "0 0 22px" }}>So Kiiro is deliberately small. When you hire me, you work with me — from the first audit to the day we launch. Senior craft on every pixel, one accountable point of contact, and the speed that only comes from removing the layers.</p>
            <p style={{ margin: 0 }}>The result is a website that behaves like your best salesperson: always on, always closing, and entirely yours.</p>
          </Reveal>
        </div>
      </section>

      {/* stats band */}
      <section style={{ background: NYEL, color: INK }}>
        <div className="neo-3" style={{ maxWidth: 1100, margin: "0 auto", padding: "clamp(48px,6vw,80px) 24px", display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
          {STATS.map((s, i) => {
            const short = s[1].length <= 2; // "+" and "%" stay inline with the number
            return (
              <Reveal key={i} delay={i * 0.08}>
                <div style={{ borderTop: "3px solid " + INK, paddingTop: 16 }}>
                  <div style={{ fontFamily: COND, fontSize: "clamp(3rem,6vw,5rem)", lineHeight: 0.9, letterSpacing: "-0.02em" }}>
                    {short ? <CountUp to={parseInt(s[0])} suffix={s[1]} /> : <CountUp to={parseInt(s[0])} />}
                    {!short && <div style={{ fontSize: 15, letterSpacing: "0.04em", color: "rgba(0,0,0,.65)", marginTop: 8 }}>{s[1]}</div>}
                  </div>
                  <div style={{ fontSize: 14, color: "rgba(0,0,0,.65)", marginTop: 8 }}>{s[2]}</div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* principles */}
      <section style={{ background: INK, color: "#fff" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "clamp(56px,7vw,96px) 24px" }}>
          <Reveal><h2 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(1.8rem,4vw,3.2rem)", lineHeight: 0.95, margin: "0 0 44px" }}>What I believe</h2></Reveal>
          <div className="neo-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
            {PRINCIPLES.map((p, i) => (
              <Reveal key={i} delay={(i % 2) * 0.08}>
                <div style={{ border: "1px solid #262626", borderRadius: 18, padding: 28, background: "#111", height: "100%", boxSizing: "border-box" }}>
                  <div style={{ fontFamily: COND, fontSize: 22, color: NYEL, marginBottom: 12 }}>{String(i + 1).padStart(2, "0")}</div>
                  <h3 style={{ fontFamily: DISPLAY, fontSize: 19, margin: "0 0 10px", lineHeight: 1.1 }}>{p[0]}</h3>
                  <p style={{ color: "rgba(255,255,255,.68)", fontSize: 15.5, lineHeight: 1.6, margin: 0 }}>{p[1]}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* guarantee band */}
      <section className="neo-halftone neo-grain" style={{ position: "relative", overflow: "hidden", textAlign: "center" }}>
        <img src={A("neo-golden-dune.webp")} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.62)" }} />
        <Reveal style={{ position: "relative", zIndex: 3, maxWidth: 820, margin: "0 auto", padding: "clamp(64px,9vw,120px) 24px" }}>
          <div style={{ fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: ".28em", color: NYEL, marginBottom: 18 }}>The guarantee</div>
          <h2 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(2rem,5vw,4rem)", lineHeight: 0.95, letterSpacing: "-0.01em", margin: 0, color: "#fff" }}>
            If you're not happy in the first 30 days, you get your money back.
          </h2>
          <p style={{ color: "rgba(255,255,255,.8)", fontSize: 17, lineHeight: 1.6, margin: "20px auto 0", maxWidth: 520 }}>No fine print, no games. I only want to work on projects we're both proud of.</p>
        </Reveal>
      </section>

      <CalCta />
      <Footer />
    </div>
  );
}
export default About;
