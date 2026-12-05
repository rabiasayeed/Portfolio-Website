const links = [["/", "Home"], ["/about", "About"], ["/work", "Work"], ["/contact", "Contact"]];

export default function Navbar({ path, onNavigate }) {
  const isActive = (href) => path === href || (href !== "/" && path.startsWith(href));

  return (
    <header className="nav-shell">
      <div className="nav-orbit" aria-hidden="true"><span /><span /><span /></div>
      <button className="brand" onClick={() => onNavigate("/")} aria-label="Go to Rabiya Sayeed home">
        <span className="brand-mark" aria-hidden="true"><i>&lt;</i><b>/</b><i>&gt;</i></span>
        <span className="brand-copy">
          <span className="brand-name"><b>Rabiya</b><em>Sayeed</em></span>
          <small>SOFTWARE DEVELOPER</small>
        </span>
      </button>

      <nav className="nav-links" aria-label="Main navigation">
        {links.map(([href, label], index) => (
          <button
            key={href}
            className={isActive(href) ? "active" : ""}
            onClick={() => onNavigate(href)}
          >
            <span className="nav-index">0{index + 1}</span>
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="nav-actions">
        <span className="nav-status"><i /> Available</span>
        <button className="nav-cta" onClick={() => onNavigate("/contact")}>
          <span>Let’s talk</span><em>↗</em>
        </button>
        <button className="nav-menu" aria-label="Open navigation" onClick={(e) => e.currentTarget.parentElement.parentElement.classList.toggle("menu-open")}>
          <span /><span /><span />
        </button>
      </div>

      <nav className="nav-mobile" aria-label="Mobile navigation">
        {links.map(([href, label], index) => (
          <button key={href} className={isActive(href) ? "active" : ""} onClick={(e) => {
            onNavigate(href);
            e.currentTarget.closest(".nav-shell")?.classList.remove("menu-open");
          }}>
            <span>0{index + 1}</span>{label}<b>↗</b>
          </button>
        ))}
      </nav>
    </header>
  );
}
