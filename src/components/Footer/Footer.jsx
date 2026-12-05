export default function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="footer-main">
        <span className="eyebrow">RABIYA SAYEED</span>
        <h2>Full-Stack Developer</h2>
        <p className="footer-note">
          Building practical, responsive web applications with clean interfaces and reliable functionality.
        </p>
      </div>

      <div className="footer-column">
        <span className="footer-title">Navigation</span>
        <div className="footer-links">
          <button onClick={() => onNavigate("/")}>Home</button>
          <button onClick={() => onNavigate("/about")}>About</button>
          <button onClick={() => onNavigate("/work")}>Projects</button>
          <button onClick={() => onNavigate("/contact")}>Contact</button>
        </div>
      </div>

      <div className="footer-column">
        <span className="footer-title">Get in touch</span>
        <button className="footer-cta" onClick={() => onNavigate("/contact")}>Contact me</button>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Rabiya Sayeed. All rights reserved.</span>
        <span>Built with React</span>
      </div>
    </footer>
  );
}
