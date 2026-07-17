import "./not-found.css";

export default function NotFound() {
  return (
    <div className="k404">
      <div className="wrap neo-halftone neo-grain">
        <img className="bg" src="/imagery/neo-ruins-launch.webp" alt="" />
        <div className="veil" />
        <div className="logo">KIIRO<span className="y">.</span></div>
        <div className="inner">
          <div className="kick">Lost the trail</div>
          <p className="code">4<span className="y">0</span>4</p>
          <h1>This page has crumbled to ruins.</h1>
          <p>The page you're after moved, changed, or never existed. Let's get you back to something that converts.</p>
          <div className="btns">
            <a className="btn btn-y" href="/">Back to home →</a>
            <a className="btn btn-o" href="https://cal.com/abdullahsaeed/15min?user=abdullahsaeed">Book a call</a>
          </div>
          <div className="links">
            <a href="/services">Services</a>
            <a href="/work">Work</a>
            <a href="/blog">Journal</a>
            <a href="/contact">Contact</a>
          </div>
        </div>
      </div>
    </div>
  );
}
