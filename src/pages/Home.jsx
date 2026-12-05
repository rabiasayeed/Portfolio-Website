import { projects } from "../data";
const Reveal = ({children, className=""}) => <div className={`reveal ${className}`}>{children}</div>;
export default function Home({ onNavigate }) { return <>
  <section className="home-hero">
    <div className="hero-kicker"><span>AVAILABLE FOR SELECT PROJECTS</span><i>●</i></div>
    <Reveal className="hero-title"><h1>Digital products<br/><span>with a pulse.</span></h1></Reveal>
    <Reveal className="hero-bottom"><p>I’m Rabiya — a full-stack developer crafting bold interfaces, reliable systems and experiences that feel alive.</p><button onClick={() => onNavigate("/work")} className="circle-link">Explore work <span>↗</span></button></Reveal>
    <div className="hero-grid"><span>SCROLL TO EXPLORE</span><span>01 — 09</span></div>
  </section>
  <section className="statement"><Reveal><span className="eyebrow">SELECTED / 2025—26 / 09 BUILDS</span><h2>I turn ideas into <em>usable, expressive</em> digital experiences.</h2></Reveal></section>
  <section className="home-work"><div className="section-head"><span className="eyebrow">01 / SELECTED WORK</span><button onClick={() => onNavigate("/work")}>View all work ↗</button></div>{projects.slice(0,4).map((p,i)=><Reveal key={p.slug}><button className={`work-row accent-${p.accent}`} onClick={() => onNavigate(`/work/${p.slug}`)}><span>{p.number}</span><div><h3>{p.title}</h3><p>{p.category}</p></div><strong>{p.visual}</strong><b>↗</b></button></Reveal>)}</section>
  <section className="home-about"><Reveal><span className="eyebrow">02 / APPROACH</span><h2>Design-minded.<br/><em>Engineering-led.</em></h2><p>I enjoy the space between visual design and code — where motion, accessibility, performance and product thinking meet.</p><button onClick={() => onNavigate("/about")} className="text-link">More about me ↗</button></Reveal></section>
</>; }
