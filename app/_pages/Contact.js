"use client";
import React from "react";
// Kiiro — Neoclassical Contact page with live embedded Cal.com calendar.
const { useState, useRef, useEffect } = React;
const PAPER = "#F3EFE6", INK = "#0A0A0A", NYEL = "#FFE500";
const DISPLAY = "var(--neo-display)";
const COND = "var(--neo-cond)";
// Cal.com: change CAL_USER/CAL_EVENT to reconfigure the embed + links.
const CAL_USER = "abdullahsaeed";
const CAL_EVENT = "15min";
const CAL_LINK = `https://cal.com/${CAL_USER}/${CAL_EVENT}?user=${CAL_USER}`;
const CAL_SLUG = `${CAL_USER}/${CAL_EVENT}`;
const SITE = { Home: "/", Services: "/services", Work: "/work", Journal: "/blog", Pricing: "/pricing", Contact: "/contact", Studio: "/about" };
const NAVI = ["Services", "Work", "Journal", "Pricing", "Contact", "Studio"];
const A = (n) => "/imagery/" + n;

function useInView(th = 0.14) {
  const ref = useRef(null); const [s, set] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const inV = () => { const r = el.getBoundingClientRect(); return r.top < (innerHeight || 800) * 0.96 && r.bottom > 0; };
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

/* ---------- Cal.com inline embed ---------- */
function CalEmbed() {
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let cancelled = false;
    try {
      (function (C, A, L) { let p = function (a, ar) { a.q.push(ar); }; let d = C.document; C.Cal = C.Cal || function () { let cal = C.Cal; let ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }; const namespace = ar[1]; api.q = api.q || []; if (typeof namespace === "string") { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ["initNamespace", namespace]); } else p(cal, ar); return; } p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
      window.Cal("init", CAL_EVENT, { origin: "https://cal.com" });
      window.Cal.ns[CAL_EVENT]("inline", {
        elementOrSelector: "#cal-inline",
        config: { layout: "month_view", theme: "dark" },
        calLink: CAL_SLUG,
      });
      window.Cal.ns[CAL_EVENT]("ui", { hideEventTypeDetails: false, layout: "month_view", cssVarsPerTheme: { dark: { "cal-brand": "#FFE500" } } });
      // consider it ready if the iframe mounts
      const check = setInterval(() => {
        const el = document.querySelector("#cal-inline iframe");
        if (el) { if (!cancelled) setReady(true); clearInterval(check); }
      }, 400);
      const giveUp = setTimeout(() => { clearInterval(check); if (!cancelled && !document.querySelector("#cal-inline iframe")) setFailed(true); }, 6000);
      return () => { cancelled = true; clearInterval(check); clearTimeout(giveUp); };
    } catch (e) { setFailed(true); }
  }, []);
  return (
    <div style={{ position: "relative", background: "#0f0f0f", border: "1px solid #262626", borderRadius: 18, padding: 8, minHeight: 660 }}>
      {!ready && !failed && (
        <div style={{ position: "absolute", inset: 0, display: "grid", placeContent: "center", color: "rgba(255,255,255,.5)", fontSize: 14 }}>Loading calendar…</div>
      )}
      {failed ? (
        <div style={{ minHeight: 640, display: "grid", placeContent: "center", textAlign: "center", padding: 24 }}>
          <div style={{ fontFamily: DISPLAY, fontSize: 22, marginBottom: 10 }}>Open the calendar</div>
          <p style={{ color: "rgba(255,255,255,.65)", fontSize: 15, margin: "0 0 20px" }}>The live calendar couldn't load here. Book directly on Cal.com:</p>
          <a href={CAL_LINK} target="_blank" rel="noopener" style={{ justifySelf: "center", background: NYEL, color: INK, fontWeight: 700, fontSize: 15, padding: "14px 24px", borderRadius: 999, textDecoration: "none" }}>Book a 15-min call &rarr;</a>
        </div>
      ) : (
        <div id="cal-inline"></div>
      )}
    </div>
  );
}

function Nav() {
  return (
    <div style={{ position: "sticky", top: 0, zIndex: 60, background: "rgba(10,10,10,0.82)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", height: 62, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <a href={SITE.Home} style={{ fontFamily: DISPLAY, fontSize: 19, color: "#fff", textDecoration: "none" }}>KIIRO<span style={{ color: NYEL }}>.</span></a>
        <nav className="neo-nav" style={{ display: "flex", gap: 6 }}>
          {NAVI.map((x) => <a key={x} href={SITE[x]} style={{ padding: "8px 12px", fontSize: 14, color: x === "Contact" ? NYEL : "rgba(255,255,255,.7)", textDecoration: "none" }}>{x}</a>)}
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
          <p style={{ color: "rgba(255,255,255,.55)", fontSize: 14, maxWidth: 300, marginTop: 12, lineHeight: 1.6 }}>Websites, sculpted to sell. Let's build yours.</p>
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

function Contact() {
  const [f, setF] = useState({ name: "", email: "", url: "", msg: "" });
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const inputStyle = { width: "100%", boxSizing: "border-box", height: 52, borderRadius: 12, border: "1px solid rgba(255,255,255,.2)", background: "rgba(0,0,0,.4)", color: "#fff", padding: "0 18px", fontFamily: "var(--neo-body)", fontSize: 15, outline: "none" };
  return (
    <div>
      <Nav />
      {/* hero + form */}
      <section className="neo-halftone neo-grain" style={{ position: "relative", overflow: "hidden" }}>
        <img src={A("neo-hand-light.webp")} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: .5 }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,.85), rgba(0,0,0,.72))" }} />
        <div className="neo-2" style={{ position: "relative", zIndex: 3, maxWidth: 1100, margin: "0 auto", padding: "clamp(60px,8vw,110px) 24px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 52, alignItems: "center" }}>
          <Reveal>
            <div>
              <div style={{ fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: ".28em", color: "rgba(255,255,255,.6)", marginBottom: 16 }}>Let's talk</div>
              <h1 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(2.4rem,5.5vw,5rem)", lineHeight: 0.9, letterSpacing: "-0.01em", margin: 0 }}>
                Tell me about<br />your <span style={{ color: NYEL }}>project.</span>
              </h1>
              <p style={{ maxWidth: 420, marginTop: 22, fontSize: 16.5, lineHeight: 1.6, color: "rgba(255,255,255,.78)" }}>
                Send the form and I'll reply within 24 hours with a conversion blueprint — or scroll down and grab a time on my calendar right now.
              </p>
              <div style={{ marginTop: 28, display: "grid", gap: 12, fontSize: 15 }}>
                <a href="mailto:hello@withkiiro.com" style={{ color: "#fff", textDecoration: "none", display: "inline-flex", gap: 10 }}><span style={{ color: NYEL }}>&#9993;</span> hello@withkiiro.com</a>
                <a href={CAL_LINK} style={{ color: "#fff", textDecoration: "none", display: "inline-flex", gap: 10 }}><span style={{ color: NYEL }}>&#9990;</span> Book a 15-minute call</a>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <form onSubmit={async (e) => { e.preventDefault(); setSent(true); try { await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, source: "contact-page" }) }); } catch (err) { console.error(err); } }} style={{ background: "rgba(15,15,15,0.8)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", border: "1px solid rgba(255,255,255,.14)", borderRadius: 22, padding: 28, display: "grid", gap: 14 }}>
              {sent ? (
                <div style={{ textAlign: "center", padding: "36px 8px" }}>
                  <div style={{ fontFamily: DISPLAY, fontSize: 26, color: NYEL, marginBottom: 10 }}>Got it.</div>
                  <p style={{ color: "rgba(255,255,255,.75)", fontSize: 15, margin: 0 }}>Thanks {f.name || "there"} — I'll reply within 24 hours. Want to talk sooner? <a href={CAL_LINK} style={{ color: NYEL }}>Grab a time below.</a></p>
                </div>
              ) : (
                <>
                  <div style={{ fontFamily: DISPLAY, fontSize: 18 }}>Get your free audit</div>
                  <input required placeholder="Your name" value={f.name} onChange={set("name")} style={inputStyle} />
                  <input required type="email" placeholder="Email" value={f.email} onChange={set("email")} style={inputStyle} />
                  <input placeholder="Website URL (optional)" value={f.url} onChange={set("url")} style={inputStyle} />
                  <textarea placeholder="What are you looking to build?" value={f.msg} onChange={set("msg")} rows={3} style={{ ...inputStyle, height: "auto", padding: "14px 18px", resize: "vertical", lineHeight: 1.5 }} />
                  <button type="submit" style={{ height: 54, borderRadius: 999, border: "none", background: NYEL, color: INK, fontFamily: "var(--neo-body)", fontWeight: 700, fontSize: 16, cursor: "pointer" }}>Send it &rarr;</button>
                  <p style={{ margin: 0, textAlign: "center", fontSize: 12.5, color: "rgba(255,255,255,.5)" }}>No spam. A real reply within 24 hours.</p>
                </>
              )}
            </form>
          </Reveal>
        </div>
      </section>

      {/* embedded calendar */}
      <section style={{ background: INK, color: "#fff" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", padding: "clamp(56px,7vw,96px) 24px" }}>
          <Reveal style={{ textAlign: "center", marginBottom: 36 }}>
            <div style={{ fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: ".28em", color: "rgba(255,255,255,.5)", marginBottom: 16 }}>Pick a time</div>
            <h2 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(2rem,4.5vw,3.6rem)", lineHeight: 0.95, margin: 0 }}>Book your free intro call.</h2>
            <p style={{ color: "rgba(255,255,255,.6)", marginTop: 14, fontSize: 16 }}>15 minutes, no pressure. Straight to the person who'll build your site.</p>
          </Reveal>
          <Reveal delay={0.08}><CalEmbed /></Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
export default Contact;
