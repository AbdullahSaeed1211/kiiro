"use client";
import React from "react";
// Kiiro — Neoclassical editorial blog. Index (featured + grid) and full article reader.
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
const POSTS = [
  {
    id: "conversion-machine",
    cat: "Conversion",
    title: "Your website is a brochure. Make it a salesperson.",
    dek: "The single mental shift that separates sites that look good from sites that print money.",
    img: A("blog-column-garden.webp"), read: "6 min", date: "Jun 28, 2026", featured: true,
    body: [
      { t: "p", c: "Most business owners judge a website by how it looks. That's the wrong scoreboard. A website has exactly one job: to turn a stranger's attention into a customer's decision. Everything else is decoration." },
      { t: "h2", c: "Pretty is not the same as persuasive" },
      { t: "p", c: "A beautiful site with no clear next step is a gallery. Visitors admire it, then leave. A conversion machine is built backwards from the action you want — book a call, buy the thing, join the list — and every section earns its place by moving people toward that action." },
      { t: "quote", c: "A beautiful site isn't the goal. Revenue is." },
      { t: "h2", c: "The three questions every page must answer" },
      { t: "p", c: "Within five seconds, a visitor is silently asking: What is this? Is it for me? What do I do next? If your page doesn't answer all three above the fold, the rest of the design doesn't matter." },
      { t: "ul", c: ["Lead with the outcome, not the feature.", "One primary action per screen — no competing buttons.", "Proof close to the ask: numbers, names, results."] },
      { t: "h2", c: "Start with one number" },
      { t: "p", c: "Pick the single metric that matters most to your business — leads per week, checkout rate, calls booked — and design the whole page in service of moving it. Constraints make better websites." },
    ],
  },
  {
    id: "one-time-vs-retainer",
    cat: "Business",
    title: "Why we charge once, not monthly.",
    dek: "Owning your website beats renting it. Here's the math and the philosophy.",
    img: A("blog-cablecar.webp"), read: "6 min", date: "Jun 20, 2026",
    body: [
      { t: "p", c: "The web design industry has a subscription problem. Almost every agency and freelancer will tell you that websites need ongoing maintenance, constant attention, monthly care — and that you should pay for it forever, just to keep the site you already paid to build. Most of the time, that's not the website talking. That's the agency's revenue model talking." },
      { t: "h2", c: "What a retainer really buys" },
      { t: "p", c: "Most retainers quietly pay for the agency's overhead, not your growth. Think about what $2,000 per month actually delivers across twelve months: $24,000 spent, and at the end of the year you still don't own the site outright under most contracts. If you stop paying, the relationship ends, access may change, and the institutional knowledge of your project leaves with the account manager. You've rented twelve months of access to people who are, in truth, spread across thirty other clients." },
      { t: "p", c: "This isn't a blanket argument against retainers. There are legitimate reasons to want ongoing professional help — more on that shortly. The problem is the default: that websites are sold as subscriptions because subscriptions are good for the people selling them. The buyer rarely stops to ask whether it's good for them." },
      { t: "h2", c: "The math agencies don't show you" },
      { t: "p", c: "A typical agency engagement: $10,000 upfront build, $2,000 per month to maintain and optimise. Year one total: $34,000. Year two: $24,000. Year three: $24,000. Three-year total: $82,000 — for a website you often didn't own outright in the first place. Compare that to a one-time build at $1,900, with full ownership of code, hosting, and content, plus an optional $150 per month Care Plan for ongoing support. Three-year total with the Care Plan: $7,300. The difference stays in the business — on ads, on team, on inventory, on anything that directly generates revenue." },
      { t: "ul", c: ["Agency year one: $10,000 build + $24,000 retainer = $34,000", "Agency year two: $24,000", "Agency year three: $24,000", "Agency three-year total: $82,000 (ownership unclear in most contracts)", "Kiiro three-year total with Care Plan: $7,300 (fully owned from day one)"] },
      { t: "quote", c: "Own it. No monthly ransom." },
      { t: "h2", c: "The lock-in you don't notice until it's too late" },
      { t: "p", c: "Retainer relationships create a second kind of lock-in beyond cost: knowledge lock-in. The agency knows your site, your accounts, your hosting credentials. Over time, the idea of migrating away feels enormous — re-briefing a new team, transferring access, hoping nothing breaks in the handover. So you stay, even when the relationship has stopped delivering value, because leaving feels harder than the monthly charge. This is not an accident. It's how retainer businesses are designed to function." },
      { t: "h2", c: "When retainers do make sense" },
      { t: "p", c: "To be fair: some businesses genuinely benefit from ongoing agency relationships. If you're running high-frequency A/B tests, iterating on landing pages against live ad spend every week, and need a dedicated team tracking conversion at the campaign level — a structured retainer with a specialist agency can make sense. The output is real and measurable. But this describes perhaps 10% of the small businesses paying monthly agency fees. The other 90% are paying for a site that mostly stays the same, maintained by a team that mostly doesn't look at it." },
      { t: "h2", c: "What ownership actually means" },
      { t: "p", c: "When we deliver a project, you get the code in a repository you own. You get the domain pointing wherever you choose. You get hosting on infrastructure you control. You get a handover session walking through how to make basic content changes yourself. The site is yours in the same way your office is yours after a purchase — not leased, not licensed, not contingent on a vendor relationship continuing to function." },
      { t: "p", c: "This matters for a second reason: freedom. When you own your site, you're free to bring in anyone later — another developer, a new designer, an in-house hire. No proprietary CMS that only the original agency understands. No 'we'll need to rebuild from scratch' when you eventually outgrow the relationship. The code is documented, standard, and portable." },
      { t: "h2", c: "The Care Plan exception" },
      { t: "p", c: "There are things worth paying for on an ongoing basis: fast reliable hosting, security monitoring, software updates that prevent vulnerabilities, and a standing relationship with someone who knows your site and can fix something quickly when it breaks. Our Care Plan covers exactly this — nothing more. It's entirely optional. If you have an in-house developer, skip it. If you want peace of mind and a fast response time, it's there. The critical difference: it doesn't hold your site hostage. Cancel tomorrow and your site keeps running, your code stays yours, nothing changes." },
      { t: "p", c: "The question worth asking any agency before you sign: if I stop paying tomorrow, what happens to my site? If the answer is anything other than 'nothing — you own it entirely,' read the contract again very carefully before you commit." },
    ],
  },
  {
    id: "speed-is-a-feature",
    cat: "Performance",
    title: "Speed is a feature your customers can feel.",
    dek: "Every 100ms of load time is a slice of revenue. Here's how we keep sites under two seconds.",
    img: A("blog-lake-valley.webp"), read: "5 min", date: "Jun 12, 2026",
    body: [
      { t: "p", c: "A slow site doesn't feel slow to you — you built it, you've seen it a hundred times, you're patient with it. It feels slow to the stranger deciding whether you're worth their time. They leave before your hero even finishes loading. And here's what matters: they don't think 'that site was slow.' They think 'I'm not sure about these guys' — and open the next result." },
      { t: "h2", c: "The number that puts it plainly" },
      { t: "p", c: "Google's research has consistently shown that as page load time goes from one second to three seconds, the probability of bounce increases by 32%. From one second to five seconds: 90%. From one second to ten seconds: 123%. These aren't edge cases — a three-second load time is extremely common, particularly on mobile, where the majority of web traffic now lives. If your site takes four seconds to load on a phone, you're losing roughly half your visitors before they've seen a single word of your copy." },
      { t: "h2", c: "Why slow sites lose money before the bounce" },
      { t: "p", c: "The bounce rate problem is visible. What's invisible is the trust erosion that happens even when someone stays. A slow site — one that loads text before images, where elements shift as fonts load, where the page reflows twice before settling — communicates something about your business. It says: we haven't thought carefully about the details here. And if you haven't thought carefully about this, why would I trust you with my money? Speed is a proxy signal for care. Instant-loading sites feel trustworthy in the same wordless way a clean, organised office does." },
      { t: "h2", c: "The cheap wins" },
      { t: "ul", c: ["Compress and convert images to WebP or AVIF — the single highest-impact change on most sites.", "Lazy-load images below the fold so the browser prioritises what's visible first.", "Ship less JavaScript — every framework dependency adds load time; question each one.", "Self-host or preload fonts so text renders on the first paint, not the second.", "Cache aggressively at the edge using a CDN so servers aren't doing full work on every request.", "Defer non-critical scripts — analytics, chat widgets, social embeds — until after the page is interactive."] },
      { t: "p", c: "None of this is glamorous. There's no design award for a well-configured cache policy. But each of these compounds. A site that applies all six consistently delivers under a two-second load time on mobile 4G — which puts you in the top quartile of websites globally, and faster than almost every competitor in your category." },
      { t: "h2", c: "What fast looks like in practice" },
      { t: "p", c: "For Simply Mortgage, a mortgage advisor site, load time dropped from 6.2 seconds to under 1.4 seconds on mobile. That change contributed directly to a 38% increase in enquiries — not because the offer changed, the copy changed, or the ad targeting changed, but because the people clicking the ads were now actually seeing the page before deciding to leave. For Sproutly, a mobile-first course platform, optimising images and stripping unused JavaScript brought the Lighthouse performance score to 97. Mobile checkout completion tripled. Speed wasn't the whole story — but it was the floor everything else stood on." },
      { t: "h2", c: "The Core Web Vitals connection" },
      { t: "p", c: "Since 2021, Google has used Core Web Vitals as a direct ranking signal. The three metrics that matter: Largest Contentful Paint (LCP — how fast the main content loads, target under 2.5 seconds), Cumulative Layout Shift (CLS — how much the page jumps as it loads, target under 0.1), and Interaction to Next Paint (INP — how responsive the page feels to taps and clicks, target under 200ms). A site that fails these isn't just slow for users — it's actively penalised in search rankings, compounding the direct conversion loss with reduced organic visibility and lower ad quality scores." },
      { t: "h2", c: "How to audit your own site" },
      { t: "p", c: "Run your site through PageSpeed Insights at pagespeed.web.dev. Look at the mobile score, not the desktop one — desktop scores are almost always higher and almost always irrelevant to where your visitors actually come from. The tool shows exactly which issues are costing you the most points and gives specific, actionable recommendations. If your mobile score is below 70, you have a problem worth fixing before you spend another penny on ads or content. If it's below 50, it's urgent." },
      { t: "p", c: "Speed isn't the most exciting part of web design. But it's the part that compounds quietly in your favour — more conversions, better rankings, more trust — while everyone else is still arguing about button colours." },
    ],
  },
  {
    id: "brand-that-commands",
    cat: "Brand",
    title: "Look like the category leader before you are one.",
    dek: "Brand isn't a logo. It's the confidence a visitor feels in the first two seconds.",
    img: A("blog-redwoods.webp"), read: "5 min", date: "Jun 4, 2026",
    body: [
      { t: "p", c: "Buyers decide whether to take you seriously long before they read your copy. A coherent brand — type, color, spacing, tone — signals that you'll be just as considered with their money." },
      { t: "quote", c: "Consistency reads as competence." },
      { t: "p", c: "You don't need a rebrand every quarter. You need a small, disciplined system applied everywhere, without exception." },
    ],
  },
  {
    id: "ads-that-pay-back",
    cat: "Growth",
    title: "Stop running ads to a page that can't close.",
    dek: "The fastest way to waste ad budget is a great campaign pointed at a weak landing page.",
    img: A("blog-hills-poppies.webp"), read: "4 min", date: "May 27, 2026",
    body: [
      { t: "p", c: "Ad platforms are very good at getting the right person to click. What happens after the click is entirely on your page — and that's where most budgets quietly die." },
      { t: "h2", c: "Match the message" },
      { t: "p", c: "The promise in the ad must be the first thing on the page. Break that continuity and you break trust in the one second you had it." },
    ],
  },
  {
    id: "launch-in-two-weeks",
    cat: "Process",
    title: "How we launch a real site in 7–14 days.",
    dek: "Speed isn't cutting corners. It's cutting the waiting.",
    img: A("neo-figure-hill.webp"), read: "6 min", date: "May 18, 2026",
    body: [
      { t: "p", c: "Agencies take months because of layers — account managers, hand-offs, approval queues. Remove the layers and the work itself doesn't take that long." },
      { t: "h2", c: "Progress you can see daily" },
      { t: "p", c: "You work directly with the person building it, approve each milestone, and never wonder what's happening. Fast is a byproduct of focus." },
    ],
  },
];

/* ---------- shared chrome ---------- */
function Nav({ onHome }) {
  return (
    <div style={{ position: "sticky", top: 0, zIndex: 60, background: "rgba(10,10,10,0.82)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", height: 62, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <a href={SITE.Home} style={{ fontFamily: DISPLAY, fontSize: 19, color: "#fff", textDecoration: "none", letterSpacing: "-.01em" }}>KIIRO<span style={{ color: NYEL }}>.</span></a>
        <nav className="neo-nav" style={{ display: "flex", gap: 6 }}>
          {NAVI.map((n) => <a key={n} href={SITE[n]} style={{ padding: "8px 12px", fontSize: 14, color: n === "Journal" ? NYEL : "rgba(255,255,255,.7)", textDecoration: "none" }}>{n}</a>)}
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
          <div style={{ fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: ".28em", color: "rgba(0,0,0,.5)", marginBottom: 16 }}>Ready when you are</div>
          <h2 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(2rem,4.5vw,3.6rem)", lineHeight: 0.92, margin: 0 }}>Enough reading.<br />Let's build it.</h2>
          <p style={{ maxWidth: 420, marginTop: 18, fontSize: 16, lineHeight: 1.6, color: "rgba(0,0,0,.72)" }}>Grab a free 15-minute intro call. Bring your site — you'll leave with at least one concrete way to convert more of your traffic.</p>
        </div>
        <div style={{ display: "flex", justifyContent: "flex-start" }}>
          <a href={CAL_LINK} style={{ display: "inline-flex", alignItems: "center", gap: 10, background: INK, color: "#fff", fontWeight: 700, fontSize: 16, padding: "18px 30px", borderRadius: 999, textDecoration: "none" }}>Book a 15-min call &rarr;</a>
        </div>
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
          <p style={{ color: "rgba(255,255,255,.55)", fontSize: 14, maxWidth: 300, marginTop: 12, lineHeight: 1.6 }}>Websites, sculpted to sell. Field notes from the studio.</p>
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

/* ---------- article card ---------- */
function PostCard({ p, onOpen }) {
  const [h, setH] = useState(false);
  return (
    <a href={"#" + p.id} onClick={(e) => { e.preventDefault(); onOpen(p); }}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ textDecoration: "none", color: "inherit", display: "block" }}>
      <div style={{ borderRadius: 18, overflow: "hidden", border: "1px solid #262626", background: "#111", transition: "transform .3s, border-color .3s", transform: h ? "translateY(-4px)" : "none", borderColor: h ? "rgba(255,229,0,.5)" : "#262626", height: "100%" }}>
        <div className="neo-halftone" style={{ position: "relative", aspectRatio: "16/10", overflow: "hidden" }}>
          <img src={p.img} alt={p.title} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <span style={{ position: "absolute", top: 12, left: 12, background: NYEL, color: INK, fontSize: 11, fontWeight: 700, padding: "5px 11px", borderRadius: 999, textTransform: "uppercase", letterSpacing: ".08em" }}>{p.cat}</span>
        </div>
        <div style={{ padding: "20px 20px 24px" }}>
          <h3 style={{ fontFamily: DISPLAY, fontSize: 18, lineHeight: 1.15, margin: 0 }}>{p.title}</h3>
          <p style={{ color: "rgba(255,255,255,.6)", fontSize: 14.5, lineHeight: 1.55, margin: "12px 0 16px" }}>{p.dek}</p>
          <div style={{ color: "rgba(255,255,255,.4)", fontSize: 12.5, textTransform: "uppercase", letterSpacing: ".1em" }}>{p.date} &middot; {p.read} read</div>
        </div>
      </div>
    </a>
  );
}

/* ---------- index view ---------- */
function Index({ onOpen }) {
  const [cat, setCat] = useState("All");
  const cats = ["All", ...Array.from(new Set(POSTS.map((p) => p.cat)))];
  const feat = POSTS.find((p) => p.featured);
  const rest = POSTS.filter((p) => p !== feat && (cat === "All" || p.cat === cat));
  return (
    <div>
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "clamp(48px,7vw,90px) 24px 24px" }}>
        <Reveal>
          <div style={{ fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: ".28em", color: "rgba(255,255,255,.5)", marginBottom: 18 }}>The Kiiro Journal</div>
          <h1 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(2.6rem,8vw,6rem)", lineHeight: 0.86, letterSpacing: "-0.01em", margin: 0 }}>
            Notes on<br /><span style={{ color: NYEL }}>conversion</span> &amp; craft.
          </h1>
          <p style={{ maxWidth: 560, marginTop: 22, fontSize: 17, lineHeight: 1.6, color: "rgba(255,255,255,.7)" }}>
            Practical field notes on building websites that sell — conversion, brand, ads, and the business of shipping fast. No fluff, no theory for its own sake.
          </p>
        </Reveal>
      </section>

      {/* featured */}
      {feat && (
        <section style={{ maxWidth: 1100, margin: "0 auto", padding: "24px" }}>
          <Reveal>
            <a href={"#" + feat.id} onClick={(e) => { e.preventDefault(); onOpen(feat); }} style={{ textDecoration: "none", color: "inherit" }}>
              <div className="neo-2 neo-feat" style={{ display: "grid", gridTemplateColumns: "1.15fr 1fr", gap: 0, borderRadius: 22, overflow: "hidden", border: "1px solid #262626", background: "#111" }}>
                <div className="neo-halftone" style={{ position: "relative", minHeight: 320 }}>
                  <img src={feat.img} alt={feat.title} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div style={{ padding: "clamp(28px,4vw,48px)", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 16 }}>
                    <span style={{ background: NYEL, color: INK, fontSize: 11, fontWeight: 700, padding: "5px 11px", borderRadius: 999, textTransform: "uppercase", letterSpacing: ".08em" }}>Featured</span>
                    <span style={{ color: "rgba(255,255,255,.5)", fontSize: 12.5, textTransform: "uppercase", letterSpacing: ".1em" }}>{feat.cat}</span>
                  </div>
                  <h2 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(1.8rem,3.4vw,3rem)", lineHeight: 0.95, letterSpacing: "-0.01em", margin: 0 }}>{feat.title}</h2>
                  <p style={{ color: "rgba(255,255,255,.7)", fontSize: 16, lineHeight: 1.6, margin: "18px 0 22px" }}>{feat.dek}</p>
                  <div style={{ color: "rgba(255,255,255,.45)", fontSize: 13, textTransform: "uppercase", letterSpacing: ".1em" }}>{feat.date} &middot; {feat.read} read</div>
                </div>
              </div>
            </a>
          </Reveal>
        </section>
      )}

      {/* filters */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "28px 24px 8px" }}>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {cats.map((c) => (
            <button key={c} onClick={() => setCat(c)} style={{
              padding: "8px 16px", borderRadius: 999, cursor: "pointer", fontFamily: "var(--neo-body)", fontSize: 13.5, fontWeight: 600,
              border: "1px solid " + (cat === c ? NYEL : "rgba(255,255,255,.18)"),
              background: cat === c ? NYEL : "transparent", color: cat === c ? INK : "rgba(255,255,255,.7)", transition: "all .2s" }}>{c}</button>
          ))}
        </div>
      </section>

      {/* grid */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "24px 24px 90px" }}>
        <div className="neo-3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }}>
          {rest.map((p, i) => <Reveal key={p.id} delay={(i % 3) * 0.06} style={{ display: "flex" }}><PostCard p={p} onOpen={onOpen} /></Reveal>)}
        </div>
      </section>

      <CalCta />
    </div>
  );
}

/* ---------- article view ---------- */
function Article({ p, onHome, onOpen }) {
  useEffect(() => { window.scrollTo(0, 0); }, [p.id]);
  const more = POSTS.filter((x) => x.id !== p.id).slice(0, 3);
  const block = (b, i) => {
    if (b.t === "p") return <p key={i}>{b.c}</p>;
    if (b.t === "h2") return <h2 key={i}>{b.c}</h2>;
    if (b.t === "h3") return <h3 key={i}>{b.c}</h3>;
    if (b.t === "quote") return <blockquote key={i}>{b.c}</blockquote>;
    if (b.t === "ul") return <ul key={i}>{b.c.map((li, j) => <li key={j}>{li}</li>)}</ul>;
    return null;
  };
  return (
    <div>
      {/* hero */}
      <section className="neo-halftone neo-grain" style={{ position: "relative", minHeight: "62vh", display: "flex", alignItems: "flex-end", overflow: "hidden" }}>
        <img src={p.img} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,.45), rgba(0,0,0,.35) 40%, rgba(0,0,0,.95))" }} />
        <div style={{ position: "relative", zIndex: 3, maxWidth: 820, margin: "0 auto", padding: "0 24px 56px", width: "100%" }}>
          <a href="#" onClick={(e) => { e.preventDefault(); onHome(); }} style={{ display: "inline-flex", alignItems: "center", gap: 8, color: NYEL, fontWeight: 600, fontSize: 14, textDecoration: "none", marginBottom: 20 }}>&larr; All articles</a>
          <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 16 }}>
            <span style={{ background: NYEL, color: INK, fontSize: 11, fontWeight: 700, padding: "5px 11px", borderRadius: 999, textTransform: "uppercase", letterSpacing: ".08em" }}>{p.cat}</span>
            <span style={{ color: "rgba(255,255,255,.7)", fontSize: 13, textTransform: "uppercase", letterSpacing: ".1em" }}>{p.date} &middot; {p.read} read</span>
          </div>
          <h1 style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(2.2rem,5.2vw,4.4rem)", lineHeight: 0.9, letterSpacing: "-0.01em", margin: 0, color: "#fff", maxWidth: 760 }}>{p.title}</h1>
        </div>
      </section>

      {/* body on paper */}
      <section style={{ background: PAPER, color: INK }}>
        <div className="neo-article" style={{ maxWidth: 720, margin: "0 auto", padding: "clamp(48px,7vw,88px) 24px", fontSize: "clamp(1.05rem,1.3vw,1.22rem)", lineHeight: 1.75 }}>
          <p style={{ fontFamily: COND, fontWeight: 400, textTransform: "uppercase", fontSize: "clamp(1.4rem,2.4vw,1.9rem)", lineHeight: 1.08, letterSpacing: "-0.01em", margin: "0 0 32px", color: INK }}>{p.dek}</p>
          {p.body.map(block)}
          <div style={{ marginTop: 44, padding: "28px", borderRadius: 18, background: INK, color: "#fff", display: "flex", flexWrap: "wrap", gap: 18, alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontFamily: DISPLAY, fontSize: 20 }}>Want this for your site?</div>
              <div style={{ color: "rgba(255,255,255,.65)", fontSize: 14.5, marginTop: 6 }}>Free 15-min call. Leave with a concrete plan.</div>
            </div>
            <a href={CAL_LINK} style={{ background: NYEL, color: INK, fontWeight: 700, fontSize: 15, padding: "14px 24px", borderRadius: 999, textDecoration: "none", whiteSpace: "nowrap" }}>Book a call &rarr;</a>
          </div>
        </div>
      </section>

      {/* more */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "clamp(48px,6vw,80px) 24px" }}>
        <div style={{ fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: ".28em", color: "rgba(255,255,255,.5)", marginBottom: 24 }}>Keep reading</div>
        <div className="neo-3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }}>
          {more.map((m) => <PostCard key={m.id} p={m} onOpen={onOpen} />)}
        </div>
      </section>

      <CalCta />
    </div>
  );
}

function Blog() {
  const [active, setActive] = useState(null);
  const home = () => setActive(null);
  return (
    <div>
      <Nav onHome={home} />
      {active ? <Article p={active} onHome={home} onOpen={setActive} /> : <Index onOpen={setActive} />}
      <Footer onHome={home} />
    </div>
  );
}
export default Blog;
