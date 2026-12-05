import "./Hero.css";

const Hero = () => (
  <section className="hero" id="home">
    <div className="hero-grid" aria-hidden="true" />
    <div className="hero-orbit orbit-one" aria-hidden="true" />
    <div className="hero-orbit orbit-two" aria-hidden="true" />

    <div className="hero-copy">
      <p className="eyebrow reveal">✦ Available for opportunities</p>
      <p className="hero-kicker reveal delay-1">Hello, I&apos;m</p>

      <h1 className="hero-title reveal delay-2">
        Rabiya
        <span>Sayeed<span className="accent">.</span></span>
      </h1>

      <div className="role-line reveal delay-3">
        <span className="line" />
        <span>Full-Stack MERN Developer</span>
      </div>

      <p className="hero-description reveal delay-3">
        I create modern, responsive web experiences where clean engineering
        meets expressive design and thoughtful interaction.
      </p>

      <div className="hero-actions reveal delay-4">
        <a className="primary-button" href="#projects">
          Explore my work <span>↓</span>
        </a>
        <a className="ghost-button" href="#contact">
          Get in touch <span>↗</span>
        </a>
      </div>

      <div className="hero-stats reveal delay-4">
        <div><strong>07+</strong><span>Core skills</span></div>
        <div><strong>05</strong><span>Projects</span></div>
        <div><strong>∞</strong><span>Curiosity</span></div>
      </div>
    </div>

    <div className="hero-visual reveal delay-2">
      <div className="visual-label label-top">01 — CREATIVE CODE</div>
      <div className="portrait-wrap">
        <div className="portrait-ring ring-a" />
        <div className="portrait-ring ring-b" />
        <div className="portrait-glow" />
        <div className="portrait-card">
          <img src="https://images.unsplash.com/photo-1754548930550-be9fa88874f4?auto=format&fit=crop&fm=jpg&q=82&w=1400" alt="Colorful software development workspace" />
          <div className="portrait-overlay" />
        </div>
        <div className="floating-chip chip-react">REACT</div>
        <div className="floating-chip chip-node">NODE.JS</div>
        <div className="floating-chip chip-js">JS</div>
      </div>
      <div className="visual-label label-bottom">SCROLL TO EXPLORE ↓</div>
    </div>
  </section>
);

export default Hero;
