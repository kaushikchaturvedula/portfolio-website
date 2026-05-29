import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { projects } from "../../../data/projects";
import useReveal from "../../../hooks/useReveal";
import "./ProjectsList.scss";

const ProjectsList = () => {
  const revealRef = useReveal();

  return (
    <section className="section projects-section" ref={revealRef}>
      <div className="container">
        <span className="section-eyebrow reveal">Work</span>
        <h2 className="section-title reveal">Featured Projects</h2>
        <p className="section-lead reveal">
          AI systems across inference serving, voice agents, retrieval, and deep
          learning, plus the production engineering that runs them.
        </p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="project-card reveal"
              style={{
                "--accent": project.accent || "#38b6ff",
                transitionDelay: `${Math.min(index, 6) * 0.07}s`,
              }}
            >
              <div className="project-visual">
                {project.logo ? (
                  <img src={project.logo} alt={project.title} loading="lazy" />
                ) : (
                  <div className="project-icon-tile">
                    <FontAwesomeIcon icon={project.icon} />
                  </div>
                )}
              </div>

              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                {project.tagline && (
                  <p className="project-tagline">{project.tagline}</p>
                )}
                <p className="project-description">{project.description}</p>

                {project.highlights?.length > 0 && (
                  <div className="project-highlights">
                    {project.highlights.map((h) => (
                      <span key={h} className="highlight-chip">
                        <FontAwesomeIcon icon={faStar} />
                        {h}
                      </span>
                    ))}
                  </div>
                )}

                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsList;
