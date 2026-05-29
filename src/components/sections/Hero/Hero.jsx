import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faArrowRight, faMicrochip } from "@fortawesome/free-solid-svg-icons";
import { faLinkedinIn, faGithub } from "@fortawesome/free-brands-svg-icons";
import { profile } from "../../../data/profile";
import usePrefersReducedMotion from "../../../hooks/usePrefersReducedMotion";
import "./Hero.scss";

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
      {/* Soft ambient backdrop — stays behind the text, never a focal object. */}
      <div className="hero-aurora" aria-hidden="true">
        <span className="aurora aurora-1" />
        <span className="aurora aurora-2" />
        <span className="aurora aurora-3" />
        <div className="hero-grid" />
      </div>

      <div className="hero-content">
        <span className="hero-badge">
          <FontAwesomeIcon icon={faMicrochip} />
          AI &amp; Machine Learning Engineer
        </span>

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
    </section>
  );
};

export default Hero;
