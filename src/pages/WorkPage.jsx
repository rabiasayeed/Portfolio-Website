import { projects } from "../data";

export default function WorkPage({ onNavigate }) {
  return (
    <section className="inner-page work-page">
      <div className="page-intro">
        <span className="eyebrow">WORK / 09 PROJECTS</span>
        <h1>Things I’ve<br/><em>made so far.</em></h1>
        <p>A collection of full-stack builds, interface experiments and products created while learning, shipping and pushing the craft forward.</p>
      </div>

      <div className="project-grid">
        {projects.map((p, i) => (
          <article
            key={p.slug}
            className={`project-card accent-${p.accent}`}
            onClick={() => onNavigate(`/work/${p.slug}`)}
            tabIndex="0"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") onNavigate(`/work/${p.slug}`);
            }}
          >
            <div className="project-top"><span>{p.number}</span><span>{p.year}</span></div>

            <div className="work-photo-frame">
              <img src={p.photo} alt={`${p.title} professional developer workspace`} loading={i < 4 ? "eager" : "lazy"} />
              <div className="work-photo-overlay"></div>
              <div className="work-photo-caption">
                <span>{p.category}</span>
                <b>{p.visual}</b>
              </div>
            </div>

            <span className="eyebrow">{p.category}</span>
            <h2>{p.title}</h2>
            <p>{p.description}</p>
            <div className="tags">{p.stack.map(s => <span key={s}>{s}</span>)}</div>
            <button onClick={(e) => { e.stopPropagation(); onNavigate(`/work/${p.slug}`); }}>Open case study <b>↗</b></button>
          </article>
        ))}
      </div>
    </section>
  );
}
