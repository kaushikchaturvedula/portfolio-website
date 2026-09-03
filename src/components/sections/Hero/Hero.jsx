import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faArrowRight,
  faMicrochip,
  faTrophy,
  faArrowUpRightFromSquare,
} from "@fortawesome/free-solid-svg-icons";
import { faLinkedinIn, faGithub } from "@fortawesome/free-brands-svg-icons";
import { profile } from "../../../data/profile";
import { forgeAward } from "../../../data/awards";
import usePrefersReducedMotion from "../../../hooks/usePrefersReducedMotion";
import "./Hero.scss";

// Decorative console panel: a nod to the streaming voice pipelines and
// graph-RAG systems featured in the projects. Lines reveal in sequence.
const CONSOLE_LINES = [
  { type: "cmd", text: "voice-pipeline --stream --production" },
  { type: "step", label: "ASR", text: "whisper streaming · live partial transcripts" },
  { type: "step", label: "LLM", text: "first token < 100 ms · continuous batching" },
  { type: "step", label: "TTS", text: "speaking · barge-in armed" },
  { type: "metric", label: "e2e", text: "sub-second turn latency" },
  { type: "cmd", text: 'graph-rag query "blast radius of this rule change?"' },
  { type: "step", label: "KG", text: "multi-hop traversal → grounded, cited answer" },
];

const Hero = () => {
  const reducedMotion = usePrefersReducedMotion();
  const { roles, fullName, tagline, intro, social } = profile;
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [roles.length, reducedMotion]);

  return (
    <section className="hero-section">
      {/* Soft ambient backdrop: stays behind the text, never a focal object. */}
      <div className="hero-aurora" aria-hidden="true">
        <span className="aurora aurora-1" />
        <span className="aurora aurora-2" />
        <span className="aurora aurora-3" />
        <div className="hero-grid" />
      </div>

      <div className="hero-inner">
        <div className="hero-content">
          <div className="hero-badges">
            <span className="hero-badge">
              <FontAwesomeIcon icon={faMicrochip} />
              AI &amp; Machine Learning Engineer
            </span>

            <a
              className="hero-badge hero-badge-award"
              href={forgeAward.devpost}
              target="_blank"
              rel="noopener noreferrer"
              title={`${forgeAward.title} — ${forgeAward.event}`}
            >
              <FontAwesomeIcon icon={faTrophy} />
              {forgeAward.rank} · {forgeAward.eventShort} · {forgeAward.participants}
              <FontAwesomeIcon
                icon={faArrowUpRightFromSquare}
                className="hero-badge-ext"
              />
            </a>
          </div>

          <h1 className="hero-name">{fullName}</h1>

          <p className="hero-role-line">
            I'm{" "}
            <span key={roleIndex} className="hero-role">
              {roles[roleIndex]}
            </span>
          </p>

          <p className="hero-tagline">{tagline}</p>
          <p className="hero-intro">{intro}</p>

          <div className="hero-actions">
            <Link to="/projects" className="btn btn-primary">
              View Projects <FontAwesomeIcon icon={faArrowRight} />
            </Link>
            <Link to="/contact" className="btn btn-ghost">
              Get in Touch
            </Link>
          </div>

          <div className="hero-socials">
            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FontAwesomeIcon icon={faLinkedinIn} />
            </a>
            <a
              href={social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FontAwesomeIcon icon={faGithub} />
            </a>
            <a href={`mailto:${social.email}`} aria-label="Email">
              <FontAwesomeIcon icon={faEnvelope} />
            </a>
          </div>
        </div>

        <aside className="hero-console" aria-hidden="true">
          <div className="console-chrome">
            <span className="console-dot dot-red" />
            <span className="console-dot dot-yellow" />
            <span className="console-dot dot-green" />
            <span className="console-title">kaushik@prod — inference</span>
            <span className="console-live">
              <span className="live-dot" />
              live
            </span>
          </div>

          <div className="console-body">
            {CONSOLE_LINES.map((line, i) => (
              <div
                key={i}
                className={`console-line line-${line.type}`}
                style={{ "--line-index": i }}
              >
                {line.type === "cmd" ? (
                  <>
                    <span className="console-prompt">❯</span> {line.text}
                  </>
                ) : (
                  <>
                    <span className="console-tag">{line.label}</span>
                    {line.text}
                  </>
                )}
              </div>
            ))}
            <div className="console-line line-caret">
              <span className="console-prompt">❯</span>
              <span className="console-caret" />
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Hero;
