import "./Skills.css";

const skills = [
  ["01", "HTML", "Semantic structure"],
  ["02", "CSS", "Motion & responsive UI"],
  ["03", "JavaScript", "Interactive experiences"],
  ["04", "React", "Component architecture"],
  ["05", "Node.js", "Server-side logic"],
  ["06", "MongoDB", "Data & persistence"],
  ["07", "Git", "Version control"],
];

const Skills = () => (
  <section className="skills section-space" id="skills">
    <div className="section-heading reveal">
      <span className="section-number">02</span>
      <div>
        <p className="eyebrow">My toolkit</p>
        <h2>Skills that <em>ship.</em></h2>
      </div>
    </div>

    <div className="skills-intro reveal">
      <p>Technologies I use to move from an idea to a working product.</p>
      <span>07 technologies / growing</span>
    </div>

    <div className="skills-list">
      {skills.map(([number, name, description], index) => (
        <div className="skill-row reveal" style={{ "--delay": `${index * 70}ms` }} key={name}>
          <span className="skill-number">{number}</span>
          <h3>{name}</h3>
          <p>{description}</p>
          <span className="skill-arrow">↗</span>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
