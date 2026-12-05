import { useState } from "react";
import "./Projects.css";

const projects = [
  { number: "00", title: "Cloud Storage Service Platform", type: "Cloud SaaS / Full Stack", year: "2026", description: "A cloud-based file storage platform concept for uploading, organizing, previewing and managing digital files through a focused dashboard.", tags: ["React", "Node.js", "Express", "Cloud Storage"], accent: "cloud" },
  {
    number: "01",
    title: "E-Commerce Web App",
    type: "MERN / Full Stack",
    year: "2026",
    description:
      "A complete shopping platform with authentication, product management, cart, orders, image uploads and role-based admin workflows.",
    tags: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    accent: "shop",
  },
  {
    number: "02",
    title: "Task Management System",
    type: "MERN / Productivity",
    year: "2026",
    description:
      "A full project-management workspace with dashboards, tasks, priorities, notifications, due dates, users and admin capabilities.",
    tags: ["React", "Redux", "Express", "MongoDB", "Tailwind"],
    accent: "tasks",
  },
  {
    number: "03",
    title: "Netflix-Inspired App",
    type: "React / Streaming UI",
    year: "2026",
    description:
      "A streaming-style experience with authentication, profile navigation, movie discovery, details, trailers and a Netflix-inspired FAQ flow.",
    tags: ["React", "Vite", "CSS", "API", "Responsive UI"],
    accent: "stream",
  },
  {
    number: "04",
    title: "Blog Application",
    type: "Express / MongoDB",
    year: "2025",
    description:
      "A server-rendered blogging platform with Express, EJS, MongoDB, JWT cookie authentication, controllers, services and image uploads.",
    tags: ["Node.js", "Express", "EJS", "MongoDB", "JWT"],
    accent: "blog",
  },
  {
    number: "05",
    title: "Animated Developer Portfolio",
    type: "React / Creative UI",
    year: "2026",
    description:
      "A personal portfolio focused on motion, typography and interactive storytelling, rebuilt as a premium showcase for full-stack work.",
    tags: ["React", "Vite", "CSS", "Animation", "Responsive"],
    accent: "portfolio",
  },
];

const Projects = () => {
  const [active, setActive] = useState(null);

  return (
    <section className="projects section-space" id="projects">
      <div className="section-heading reveal">
        <span className="section-number">04</span>
        <div>
          <p className="eyebrow">Selected work / 07 projects</p>
          <h2>Things I&apos;ve <em>built.</em></h2>
        </div>
      </div>

      <div className="project-intro reveal">
        <p>
          From full-stack products to cinematic interfaces, these projects show
          how I turn an idea into a working web experience.
        </p>
        <span>Hover a project to explore</span>
      </div>

      <div className="projects-list">
        {projects.map((project, index) => (
          <article
            className={`project-card reveal ${active === index ? "is-active" : ""}`}
            key={project.title}
            style={{ "--delay": `${index * 80}ms`, "--index": index }}
            onMouseEnter={() => setActive(index)}
            onMouseLeave={() => setActive(null)}
          >
            <div className={`project-art art-${project.accent}`} aria-hidden="true">
              <span className="art-orb" />
              <span className="art-window" />
              <span className="art-line art-line-one" />
              <span className="art-line art-line-two" />
            </div>

            <div className="project-meta">
              <span className="project-number">{project.number}</span>
              <span>{project.year}</span>
              <span className="project-type">{project.type}</span>
            </div>

            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </div>

            <div className="project-arrow" aria-hidden="true">↗</div>
          </article>
        ))}
      </div>

      <div className="project-footer reveal">
        <span>MORE PROJECTS WILL BE ADDED HERE</span>
        <div className="footer-line" />
        <span>BUILD • LEARN • CREATE</span>
      </div>
    </section>
  );
};

export default Projects;
