import { projects } from "../data";

export default function ProjectDetail({ slug, onNavigate }) {
  const p = projects.find((x) => x.slug === slug);

  if (!p) {
    return <section className="inner-page"><h1>Project not found.</h1><button className="text-link" onClick={() => onNavigate("/work")}>Back to work ↗</button></section>;
  }

  const index = projects.findIndex((x) => x.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <section className={`inner-page detail-page accent-${p.accent}`}>
      <button className="back-link" onClick={() => onNavigate("/work")}>← All work</button>

      <div className="detail-hero reveal">
        <span className="eyebrow">{p.number} / {p.category} / {p.year}</span>
        <h1>{p.title}</h1>
        <p>{p.description}</p>
      </div>

      <div className={`detail-visual detail-visual-animated art-${p.accent}`}>
        <div className="detail-color-orb orb-one" />
        <div className="detail-color-orb orb-two" />
        <div className="detail-color-orb orb-three" />
        <strong>{p.visual}</strong>
        <span className="detail-visual-label">{p.visual} / CASE STUDY</span>
        <div className="scanline" />
        <div className="detail-grid-glow" />
      </div>

      <div className="detail-summary reveal">
        <div><span className="eyebrow">PROJECT OVERVIEW</span><h2>What I built & why.</h2></div>
        <p>{p.overview}</p>
      </div>

      <div className="detail-columns reveal">
        <div>
          <span className="eyebrow">FEATURES</span>
          <h2>Inside the build.</h2>
        </div>
        <div className="feature-list">
          {p.features.map((feature, i) => <div className="feature-item" key={feature}><span>0{i + 1}</span><p>{feature}</p></div>)}
        </div>
      </div>

      <div className="detail-facts reveal">
        <div><span className="eyebrow">MY ROLE</span><p>{p.role}</p></div>
        <div><span className="eyebrow">MAIN CHALLENGE</span><p>{p.challenge}</p></div>
        <div><span className="eyebrow">OUTCOME</span><p>{p.outcome}</p></div>
      </div>

      <div className="detail-stack reveal">
        <span className="eyebrow">TECHNOLOGY</span>
        <div className="tags">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
      </div>

      <button className="next-project" onClick={() => onNavigate(`/work/${next.slug}`)}>
        <small>UP NEXT</small><strong>{next.title}</strong><b>↗</b>
      </button>
    </section>
  );
}
