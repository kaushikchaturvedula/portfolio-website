import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBriefcase } from "@fortawesome/free-solid-svg-icons";
import { experience } from "../../../data/experience";
import useReveal from "../../../hooks/useReveal";
import "./ExperienceTimeline.scss";

const ExperienceTimeline = () => {
  const revealRef = useReveal();

  return (
    <section className="section experience-section" ref={revealRef}>
      <div className="container">
        <span className="section-eyebrow reveal">Career</span>
        <h2 className="section-title reveal">Professional Experience</h2>
        <p className="section-lead reveal">
          A track record across enterprise ML, AI-driven healthcare, and global
          payments infrastructure, turning research-grade models into production
          systems that ship, scale, and stay reliable.
        </p>

        <div className="timeline">
          {experience.map((exp, index) => (
            <div
              key={`${exp.company}-${index}`}
              className="timeline-item reveal"
              style={{ transitionDelay: `${Math.min(index, 5) * 0.08}s` }}
            >
              <div className="timeline-marker">
                <span className="timeline-dot" />
              </div>

              <div className="timeline-card">
                <div className="timeline-logo">
                  {exp.logo ? (
                    <img src={exp.logo} alt={`${exp.company} logo`} loading="lazy" />
                  ) : (
                    <FontAwesomeIcon
                      icon={faBriefcase}
                      className="timeline-logo-fallback"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div className="timeline-body">
                  <div className="timeline-head">
                    <h3>
                      <FontAwesomeIcon icon={faBriefcase} /> {exp.title}
                    </h3>
                    <span
                      className={`exp-type ${
                        exp.type === "Internship" ? "exp-type-intern" : ""
                      }`}
                    >
                      {exp.type}
                    </span>
                  </div>

                  <h4 className="timeline-company">{exp.company}</h4>
                  <p className="timeline-meta">
                    {exp.date}
                    {exp.location ? <span> &middot; {exp.location}</span> : null}
                  </p>

                  {exp.summary && <p className="timeline-summary">{exp.summary}</p>}

                  {exp.contributions?.length > 0 && (
                    <ul className="timeline-contributions">
                      {exp.contributions.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceTimeline;
