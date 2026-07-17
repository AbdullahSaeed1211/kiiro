import "./thank-you.css";

export const metadata = {
  title: "Thank you — message received | Kiiro",
  description: "Your message is in. Kiiro reads every message personally and replies within 24 hours with a conversion blueprint for your site.",
};

export default function ThankYou() {
  return (
    <div className="kty">
      <div className="logo">KIIRO<span className="y">.</span></div>
      <section className="hero neo-halftone neo-grain">
        <img className="bg" src="/imagery/neo-thankyou.webp" alt="" />
        <div className="veil" />
        <div className="inner">
          <div className="check">✓</div>
          <div className="kick">Message received</div>
          <h1>Thank you.</h1>
          <p>Your details are in. I read every message personally and reply within 24 hours — usually much sooner.</p>
        </div>
      </section>

      <section className="steps">
        <div className="steps-in">
          <h2>What happens next</h2>
          <div className="grid">
            <div className="step"><div className="num">1</div><h3>I review your site</h3><p>Within 24 hours I'll look at your site and goals and put together a quick conversion read.</p></div>
            <div className="step"><div className="num">2</div><h3>You get a blueprint</h3><p>A short, personalized note with the highest-leverage things to fix — yours to keep either way.</p></div>
            <div className="step"><div className="num">3</div><h3>We talk (optional)</h3><p>If it's a fit, we hop on a 15-minute call and map the project. No pressure, no sales games.</p></div>
          </div>
        </div>
      </section>

      <section className="cta">
        <h2>Don't want to wait?</h2>
        <a className="btn" href="https://cal.com/abdullahsaeed/15min?user=abdullahsaeed">Book a 15-min call →</a>
        <div className="links">
          <a href="/">Home</a>
          <a href="/work">See the work</a>
          <a href="/blog">Read the journal</a>
        </div>
      </section>
    </div>
  );
}
