import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { skillDomains } from "../../../data/skills";
import useReveal from "../../../hooks/useReveal";
import "./HomeHighlights.scss";

// Show the four headline domains on the landing page.
const HIGHLIGHT_IDS = ["inference-engineering", "voice-agents", "graph-rag", "vectorless-rag"];

const HomeHighlights = () => {
  const revealRef = useReveal();
  const highlights = HIGHLIGHT_IDS.map((id) =>
    skillDomains.find((d) => d.id === id)
  ).filter(Boolean);

  return (
    <section className="section home-highlights" ref={revealRef}>
      <div className="container">
        <span className="section-eyebrow reveal">What I Do</span>
        <h2 className="section-title reveal">Where I go deep</h2>

        <div className="highlights-grid">
          {highlights.map((domain, i) => (
            <div
              key={domain.id}
              className="highlight-card reveal"
              style={{ "--accent": domain.accent, transitionDelay: `${i * 0.07}s` }}
            >
              <div className="highlight-icon">
                <FontAwesomeIcon icon={domain.icon} />
              </div>
              <h3>{domain.title}</h3>
              <p>{domain.summary}</p>
            </div>
          ))}
        </div>

        <div className="highlights-cta reveal">
          <Link to="/skills" className="btn btn-ghost">
            Explore all expertise <FontAwesomeIcon icon={faArrowRight} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeHighlights;
