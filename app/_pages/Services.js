"use client";
import React from "react";
// Kiiro — Neoclassical services. Overview grid + inner detail pages for each offering.
const { useState, useRef, useEffect } = React;

const PAPER = "#F3EFE6", INK = "#0A0A0A", NYEL = "#FFE500";
const DISPLAY = "var(--neo-display)";
const COND = "var(--neo-cond)";
const CAL_LINK = "https://cal.com/abdullahsaeed/15min?user=abdullahsaeed";
const SITE = { Home: "/", Services: "/services", Work: "/work", Journal: "/blog", Pricing: "/pricing", Contact: "/contact", Studio: "/about" };
const NAVI = ["Services", "Work", "Journal", "Pricing", "Contact", "Studio"];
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

/* ---------- content ---------- */
const SERVICES = [
  {
    id: "websites", n: "Conversion Websites", cover: A("neo-classical-field.webp"),
    tag: "From $900", lead: "Custom-designed, lightning-fast websites engineered to turn visitors into customers. Our core craft.",
    intro: "A website is not a brochure — it is your hardest-working salesperson. We design and build sites backwards from the single action that matters to your business, so every section earns its place by moving people to act.",
    deliver: ["Custom conversion-first design", "Fast, hand-built, SEO-ready code", "Persuasive copy for every section", "Mobile-first, sub-2s load", "Analytics & lead tracking", "30-day post-launch support"],
    steps: [["Audit & strategy", "We map your goal, audience, and the highest-leverage fixes."], ["Design", "Conversion-first layouts, reviewed with you at each milestone."], ["Build", "Clean, fast code. Progress you can see daily."], ["Launch", "Live in 7–14 days, tracked and ready to optimize."]],
    price: "$900 – $3,500", priceNote: "one-time, by scope",
  },
  {
    id: "brand", n: "Brand Identity", cover: A("neo-hand-light.webp"),
    tag: "From $700", lead: "Logo, palette, type and guidelines that make you look like the category leader.",
    intro: "Buyers decide whether to take you seriously in the first two seconds. A coherent brand signals you'll be just as considered with their money. We build a small, disciplined system you can apply everywhere.",
    deliver: ["Logo & wordmark", "Color palette & type system", "Brand guidelines document", "Social & profile assets", "Business card / signature", "Editable source files"],
    steps: [["Discovery", "Who you are, who you serve, how you want to feel."], ["Direction", "Two distinct concepts to react to."], ["Refine", "We sharpen the chosen route into a system."], ["Handover", "Guidelines + every asset, yours forever."]],
    price: "$700 – $1,800", priceNote: "one-time",
  },
  {
    id: "google-ads", n: "Google Ads Management", cover: A("neo-bridge.webp"),
    tag: "From $400/mo", lead: "Campaigns pointed at a page that actually closes — so ad spend pays back.",
    intro: "Ad platforms are excellent at getting the right person to click. What happens next is on your page. We build the campaign and the landing experience together, so budget turns into booked calls, not bounces.",
    deliver: ["Account & conversion setup", "Keyword & audience research", "Ad copy & creative", "Landing page alignment", "Weekly optimization", "Transparent reporting"],
    steps: [["Setup", "Tracking, structure, and a clean account foundation."], ["Launch", "Tightly-themed campaigns matched to landing pages."], ["Optimize", "Cut what wastes, scale what works."], ["Report", "Real cost-per-lead, every week."]],
    price: "$400 / mo", priceNote: "+ ad spend",
  },
  {
    id: "social", n: "Social Media Marketing", cover: A("neo-golden-dune.webp"),
    tag: "From $500/mo", lead: "Content and management that keeps you top-of-mind and on-brand.",
    intro: "Consistency reads as competence. We keep your channels active with content that sounds like you and points back to the thing that makes you money.",
    deliver: ["Content calendar", "Post design & copy", "Scheduling & publishing", "Community management", "Monthly performance review", "On-brand templates"],
    steps: [["Plan", "Themes and a calendar aligned to your goals."], ["Create", "On-brand posts, batched and scheduled."], ["Engage", "We keep the conversation going."], ["Review", "What resonated, what's next."]],
    price: "$500 / mo", priceNote: "flexible, cancel anytime",
  },
  {
    id: "business-setup", n: "Business Setup", cover: A("neo-villa.webp"),
    tag: "From $300", lead: "Google Workspace, domain, business email and profile — done for you.",
    intro: "The unglamorous foundations that make you look established. We handle the setup so you can get to work with a professional email, a claimed profile, and tools that just work.",
    deliver: ["Domain registration & DNS", "Google Workspace setup", "Professional email accounts", "Google Business Profile", "Basic SEO groundwork", "Handover & training"],
    steps: [["Scope", "What you need, what you already have."], ["Provision", "Domain, email, and Workspace configured."], ["Verify", "Profiles claimed and verified."], ["Handover", "Logins, docs, and a short walkthrough."]],
    price: "$300 – $600", priceNote: "one-time setup",
  },
  {
    id: "quick-commerce", n: "Quick-Commerce Stores", cover: A("neo-coast.webp"),
    tag: "From $1,200", lead: "Shopify & quick-commerce storefronts ready to take orders on day one.",
    intro: "A store is a website with a cash register. We build fast, mobile-first storefronts with a checkout that gets out of the way — so the sale actually completes.",
    deliver: ["Store design & build", "Product & catalog setup", "Payments & checkout", "Fast mobile experience", "Order & inventory basics", "Launch support"],
    steps: [["Plan", "Catalog, payments, and shipping mapped."], ["Build", "Storefront designed to convert on mobile."], ["Stock", "Products, images, and pricing loaded."], ["Launch", "Open for orders, day one."]],
    price: "$1,200 – $3,500", priceNote: "one-time, by catalog size",
  },
];

/* ---------- chrome ---------- */
function Nav({ onHome }) {
  return (
    <div style={{ position: "sticky", top: 0, zIndex: 60, background: "rgba(10,10,10,0.82)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", height: 62, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <a href={SITE.Home} style={{ fontFamily: DISPLAY, fontSize: 19, color: "#fff", textDecoration: "none" }}>KIIRO<span style={{ color: NYEL }}>.</span></a>
        <nav className="neo-nav" style={{ display: "flex", gap: 6 }}>
          {NAVI.map((x) => <a key={x} href={SITE[x]} style={{ padding: "8px 12px", fontSize: 14, color: x === "Services" ? NYEL : "rgba(255,255,255,.7)", textDecoration: "none" }}>{x}</a>)}
        </nav>
        <a href={CAL_LINK} style={{ background: NYEL, color: INK, fontWeight: 700, fontSize: 14, padding: "10px 18px", borderRadius: 999, textDecoration: "none" }}>Book a call</a>
      </div>
    </div>
  );
}
function CalCta({ label = "Not sure which you need?" }) {
  return (
    <section style={{ background: NYEL, color: INK }}>
      <div className="neo-2" style={{ maxWidth: 1100, margin: "0 auto", padding: "clamp(56px,7vw,96px) 24px", display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 40, alignItems: "center" }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: ".28em", color: "rgba(0,0,0,.5)", marginBottom: 16 }}>{label}</div>
          <h2 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(2rem,4.5vw,3.6rem)", lineHeight: 0.92, margin: 0 }}>Let's figure it<br />out together.</h2>
          <p style={{ maxWidth: 420, marginTop: 18, fontSize: 16, lineHeight: 1.6, color: "rgba(0,0,0,.72)" }}>Free 15-minute call. Tell me where you're stuck and I'll tell you exactly what would move the needle — no pressure.</p>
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
          <p style={{ color: "rgba(255,255,255,.55)", fontSize: 14, maxWidth: 300, marginTop: 12, lineHeight: 1.6 }}>Websites, sculpted to sell. One studio for your whole presence.</p>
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

/* ---------- overview ---------- */
function Index({ onOpen }) {
  return (
    <div>
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "clamp(48px,7vw,90px) 24px 24px" }}>
        <Reveal>
          <div style={{ fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: ".28em", color: "rgba(255,255,255,.5)", marginBottom: 18 }}>Everything under one roof</div>
          <h1 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(2.6rem,8vw,6rem)", lineHeight: 0.86, letterSpacing: "-0.01em", margin: 0 }}>
            One studio.<br /><span style={{ color: NYEL }}>Six ways</span> to grow.
          </h1>
          <p style={{ maxWidth: 580, marginTop: 22, fontSize: 17, lineHeight: 1.6, color: "rgba(255,255,255,.7)" }}>
            Start with a website that converts — then layer on the growth engine around it. No juggling five vendors, no runaround. One accountable partner, one flat fee.
          </p>
        </Reveal>
      </section>
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "24px 24px 90px" }}>
        <div className="neo-3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }}>
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={(i % 3) * 0.06} style={{ display: "flex" }}>
              <ServiceCard s={s} onOpen={onOpen} />
            </Reveal>
          ))}
        </div>
      </section>
      <CalCta />
    </div>
  );
}
function ServiceCard({ s, onOpen }) {
  const [h, setH] = useState(false);
  return (
    <a href={"#" + s.id} onClick={(e) => { e.preventDefault(); onOpen(s); }} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ textDecoration: "none", color: "inherit", display: "block", width: "100%" }}>
      <div style={{ borderRadius: 18, overflow: "hidden", border: "1px solid #262626", background: "#111", height: "100%", transition: "transform .3s, border-color .3s", transform: h ? "translateY(-5px)" : "none", borderColor: h ? "rgba(255,229,0,.5)" : "#262626" }}>
        <div className="neo-halftone" style={{ position: "relative", aspectRatio: "16/10", overflow: "hidden" }}>
          <img src={s.cover} alt={s.n} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <span style={{ position: "absolute", top: 12, left: 12, background: NYEL, color: INK, fontSize: 12, fontWeight: 700, padding: "5px 12px", borderRadius: 999, textTransform: "uppercase", letterSpacing: ".06em" }}>{s.tag}</span>
        </div>
        <div style={{ padding: "20px 20px 24px" }}>
          <h3 style={{ fontFamily: DISPLAY, fontSize: 18, margin: 0, lineHeight: 1.1 }}>{s.n}</h3>
          <p style={{ color: "rgba(255,255,255,.6)", fontSize: 14.5, lineHeight: 1.55, margin: "12px 0 16px" }}>{s.lead}</p>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8, color: NYEL, fontWeight: 600, fontSize: 14 }}>Explore &rarr;</span>
        </div>
      </div>
    </a>
  );
}

/* ---------- detail ---------- */
function Detail({ s, onHome, onOpen }) {
  useEffect(() => { window.scrollTo(0, 0); }, [s.id]);
  const others = SERVICES.filter((x) => x.id !== s.id).slice(0, 3);
  return (
    <div>
      {/* hero */}
      <section className="neo-halftone neo-grain" style={{ position: "relative", minHeight: "60vh", display: "flex", alignItems: "flex-end", overflow: "hidden" }}>
        <img src={s.cover} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,.5), rgba(0,0,0,.3) 40%, rgba(0,0,0,.95))" }} />
        <div style={{ position: "relative", zIndex: 3, maxWidth: 1100, margin: "0 auto", padding: "0 24px 52px", width: "100%" }}>
          <a href="#" onClick={(e) => { e.preventDefault(); onHome(); }} style={{ display: "inline-flex", alignItems: "center", gap: 8, color: NYEL, fontWeight: 600, fontSize: 14, textDecoration: "none", marginBottom: 18 }}>&larr; All services</a>
          <div style={{ display: "inline-block", background: NYEL, color: INK, fontSize: 12, fontWeight: 700, padding: "5px 12px", borderRadius: 999, textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 16 }}>{s.tag}</div>
          <h1 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(2.4rem,6vw,5rem)", lineHeight: 0.9, letterSpacing: "-0.01em", margin: 0, color: "#fff" }}>{s.n}</h1>
          <p style={{ color: "rgba(255,255,255,.82)", fontSize: "clamp(1.05rem,1.5vw,1.3rem)", lineHeight: 1.55, margin: "18px 0 0", maxWidth: 600 }}>{s.lead}</p>
        </div>
      </section>

      {/* intro + deliverables on paper */}
      <section style={{ background: PAPER, color: INK }}>
        <div className="neo-2" style={{ maxWidth: 1100, margin: "0 auto", padding: "clamp(56px,8vw,100px) 24px", display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 56 }}>
          <Reveal>
            <div>
              <h2 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(1.6rem,3vw,2.4rem)", lineHeight: 1, margin: "0 0 18px" }}>What you get</h2>
              <p style={{ fontSize: "clamp(1.05rem,1.3vw,1.2rem)", lineHeight: 1.7, margin: 0, color: "rgba(0,0,0,.8)" }}>{s.intro}</p>
              <div style={{ marginTop: 28, padding: "22px 24px", borderRadius: 16, background: INK, color: "#fff", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
                <div>
                  <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: ".14em", color: "rgba(255,255,255,.5)" }}>Investment</div>
                  <div style={{ fontFamily: COND, fontSize: 34, lineHeight: 1.1, marginTop: 4 }}>{s.price}</div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,.55)" }}>{s.priceNote}</div>
                </div>
                <a href={CAL_LINK} style={{ background: NYEL, color: INK, fontWeight: 700, fontSize: 15, padding: "14px 22px", borderRadius: 999, textDecoration: "none", whiteSpace: "nowrap" }}>Start this &rarr;</a>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div style={{ background: "#fff", border: "1px solid rgba(0,0,0,.1)", borderRadius: 18, padding: 28 }}>
              <div style={{ fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: ".18em", color: "rgba(0,0,0,.5)", marginBottom: 18 }}>Deliverables</div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 13 }}>
                {s.deliver.map((d) => (
                  <li key={d} style={{ display: "flex", gap: 12, alignItems: "flex-start", fontSize: 15.5, lineHeight: 1.45 }}>
                    <span style={{ flexShrink: 0, width: 22, height: 22, borderRadius: 999, background: NYEL, color: INK, display: "grid", placeContent: "center", fontSize: 13, fontWeight: 800, marginTop: 1 }}>&#10003;</span>{d}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* process */}
      <section style={{ background: INK, color: "#fff" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "clamp(56px,7vw,96px) 24px" }}>
          <Reveal><h2 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(1.8rem,4vw,3.2rem)", lineHeight: 0.95, margin: "0 0 44px" }}>How it goes</h2></Reveal>
          <div className="neo-3" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20 }}>
            {s.steps.map((st, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div>
                  <div style={{ width: 46, height: 46, borderRadius: 999, background: NYEL, color: INK, display: "grid", placeContent: "center", fontFamily: COND, fontSize: 18, marginBottom: 16 }}>{i + 1}</div>
                  <h3 style={{ fontFamily: DISPLAY, fontSize: 17, margin: "0 0 8px" }}>{st[0]}</h3>
                  <p style={{ color: "rgba(255,255,255,.65)", fontSize: 14.5, lineHeight: 1.55, margin: 0 }}>{st[1]}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* other services */}
      <section style={{ background: PAPER, color: INK }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "clamp(48px,6vw,80px) 24px" }}>
          <div style={{ fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: ".28em", color: "rgba(0,0,0,.5)", marginBottom: 24 }}>More services</div>
          <div className="neo-3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
            {others.map((o) => (
              <a key={o.id} href={"#" + o.id} onClick={(e) => { e.preventDefault(); onOpen(o); }} style={{ textDecoration: "none", color: "inherit" }}>
                <div style={{ borderRadius: 16, overflow: "hidden", border: "1px solid rgba(0,0,0,.12)", background: "#fff", height: "100%" }}>
                  <div className="neo-halftone" style={{ position: "relative", aspectRatio: "16/9", overflow: "hidden" }}>
                    <img src={o.cover} alt={o.n} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div style={{ padding: "16px 18px 20px" }}>
                    <h3 style={{ fontFamily: DISPLAY, fontSize: 16, margin: 0 }}>{o.n}</h3>
                    <span style={{ display: "inline-flex", gap: 6, color: "rgba(0,0,0,.6)", fontWeight: 600, fontSize: 13.5, marginTop: 8 }}>Explore &rarr;</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <CalCta label={"Ready to start " + s.n + "?"} />
    </div>
  );
}

function Services() {
  const [active, setActive] = useState(null);
  const home = () => setActive(null);
  return (
    <div>
      <Nav onHome={home} />
      {active ? <Detail s={active} onHome={home} onOpen={setActive} /> : <Index onOpen={setActive} />}
      <Footer onHome={home} />
    </div>
  );
}
export default Services;
