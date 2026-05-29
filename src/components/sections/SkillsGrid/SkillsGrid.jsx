import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { skillDomains } from "../../../data/skills";
import useReveal from "../../../hooks/useReveal";
import "./SkillsGrid.scss";

const SkillsGrid = () => {
  const revealRef = useReveal();

  return (
    <section className="section skills-section" ref={revealRef}>
      <div className="container">
        <span className="section-eyebrow reveal">Expertise</span>
        <h2 className="section-title reveal">Skills &amp; Specializations</h2>
        <p className="section-lead reveal">
          Seven domains where I go deep, from squeezing latency out of model
          serving to retrieval that reasons instead of searching.
        </p>

        <div className="skills-grid">
          {skillDomains.map((domain, index) => (
            <article
              key={domain.id}
              className="skill-card reveal"
              style={{
                "--accent": domain.accent,
                transitionDelay: `${Math.min(index, 7) * 0.06}s`,
              }}
            >
              <div className="skill-card-glow" aria-hidden="true" />
              <div className="skill-icon">
                <FontAwesomeIcon icon={domain.icon} />
              </div>
              <h3 className="skill-title">{domain.title}</h3>
              <p className="skill-summary">{domain.summary}</p>
              <div className="skill-chips">
                {domain.skills.map((skill) => (
                  <span key={skill} className="skill-chip">
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsGrid;
