export default function AboutPage({ onNavigate }) {
  return (
    <section className="inner-page about-page">
      <div className="page-intro about-intro">
        <span className="eyebrow">ABOUT / 02</span>
        <h1>Building with <em>purpose.</em><br />Designing with <em>curiosity.</em></h1>
        <p>
          I’m Rabiya Sayeed, a software developer focused on creating modern web
          applications that are useful, responsive and enjoyable to interact with.
        </p>
      </div>

      <div className="about-photo-strip reveal">
        <div className="about-photo about-photo-main">
          <img src="https://images.unsplash.com/photo-1779896411954-9129882c996d?auto=format&fit=crop&fm=jpg&q=82&w=1400" alt="Developers collaborating around a laptop" />
          <span>COLLABORATE / CREATE</span>
        </div>
        <div className="about-photo about-photo-side">
          <img src="https://images.unsplash.com/photo-1769092186388-06be4308162b?auto=format&fit=crop&fm=jpg&q=82&w=1200" alt="Developer working with colorful screen lighting" />
          <span>BUILD / SHIP</span>
        </div>
      </div>

      <div className="about-layout">
        <div className="about-profile-card">
          <div className="about-profile-mark">RS<span>01</span></div>
          <div className="about-profile-line" />
          <p>SOFTWARE DEVELOPER</p>
          <strong>Full-stack web development</strong>
        </div>

        <div className="about-content">
          <p className="lead">
            I work across the frontend and backend — turning ideas into complete
            products with React, Node.js, Express and MongoDB. I enjoy solving
            practical problems while giving each interface a clear visual identity.
          </p>

          <div className="about-story">
            <div>
              <span className="about-label">01 / WHAT I DO</span>
              <p>
                From dashboards and commerce platforms to streaming interfaces and
                developer tools, I build applications from the first component to
                the final API connection.
              </p>
            </div>
            <div>
              <span className="about-label">02 / HOW I WORK</span>
              <p>
                I like clean component structure, understandable code, responsive
                layouts and purposeful animation. My goal is to make technology
                feel simple from the user’s side.
              </p>
            </div>
          </div>

          <div className="fact-grid about-facts">
            <div><span>FRONTEND</span><b>React / Vite / CSS</b></div>
            <div><span>BACKEND</span><b>Node.js / Express</b></div>
            <div><span>DATABASE</span><b>MongoDB</b></div>
            <div><span>STATE & TOOLS</span><b>Redux / Git / REST APIs</b></div>
          </div>

          <div className="about-actions">
            <button className="text-link" onClick={() => onNavigate("/work")}>Explore my projects ↗</button>
            <button className="text-link muted-link" onClick={() => onNavigate("/contact")}>Let’s work together ↗</button>
          </div>
        </div>
      </div>

      <div className="about-marquee" aria-hidden="true">
        <span>REACT</span><i>•</i><span>NODE.JS</span><i>•</i><span>MONGODB</span><i>•</i><span>UI / UX</span><i>•</i><span>FULL STACK</span><i>•</i>
      </div>
    </section>
  );
}
