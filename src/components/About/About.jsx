import "./About.css";

const About = () => (
  <section className="about section-space" id="about">
    <div className="section-heading reveal">
      <span className="section-number">01</span>
      <div>
        <p className="eyebrow">A little about me</p>
        <h2>Building with <em>purpose.</em></h2>
      </div>
    </div>

    <div className="about-layout">
      <div className="about-intro reveal">
        <p className="large-copy">
          I&apos;m a fresher MERN Stack Developer who enjoys turning ideas into
          polished digital experiences.
        </p>
        <p>
          My focus is on writing understandable code, creating responsive
          interfaces, and learning through real-world projects. I love the
          space where development, motion and visual storytelling meet.
        </p>
        <a href="#contact" className="text-link">Let&apos;s create something ↗</a>
      </div>

      <div className="about-cards">
        <article className="about-card reveal delay-1">
          <span className="card-icon">01</span>
          <h3>Frontend</h3>
          <p>Responsive React interfaces with attention to spacing, hierarchy and interaction.</p>
        </article>
        <article className="about-card featured reveal delay-2">
          <span className="card-icon">02</span>
          <h3>Backend</h3>
          <p>REST APIs and server-side applications with Node.js, Express and MongoDB.</p>
        </article>
        <article className="about-card reveal delay-3">
          <span className="card-icon">03</span>
          <h3>Always learning</h3>
          <p>Exploring better patterns, animations, accessibility and modern web tooling.</p>
        </article>
      </div>
    </div>
  </section>
);

export default About;
