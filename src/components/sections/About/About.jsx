import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGraduationCap, faMicrochip, faMicrophoneLines, faDiagramProject } from "@fortawesome/free-solid-svg-icons";
import { profile } from "../../../data/profile";
import { education } from "../../../data/education";
import useReveal from "../../../hooks/useReveal";
import "./About.scss";

const FOCUS = [
  { icon: faMicrochip, label: "Inference Engineering" },
  { icon: faMicrophoneLines, label: "Voice Agents" },
  { icon: faDiagramProject, label: "Graph & Vectorless RAG" },
];

const About = () => {
  const revealRef = useReveal();

  return (
    <section className="section about-section" ref={revealRef}>
      <div className="container">
        <span className="section-eyebrow reveal">About Me</span>
        <h2 className="section-title reveal">Engineering applied intelligence</h2>

        <div className="about-grid">
          <div className="about-portrait reveal">
            <div className="portrait-frame">
              <img src={profile.image} alt={profile.fullName} loading="lazy" />
            </div>
            <div className="about-focus">
              {FOCUS.map(({ icon, label }) => (
                <span key={label} className="focus-chip">
                  <FontAwesomeIcon icon={icon} />
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="about-text">
            {profile.bio.map((paragraph, i) => (
              <p
                key={i}
                className="reveal"
                style={{ transitionDelay: `${i * 0.08}s` }}
                dangerouslySetInnerHTML={{ __html: paragraph }}
              />
            ))}
          </div>
        </div>

        <div className="education-block">
          <h3 className="education-heading reveal">
            <FontAwesomeIcon icon={faGraduationCap} /> Education
          </h3>
          <div className="education-grid">
            {education.map((edu, i) => (
              <div
                key={edu.degree}
                className="education-card reveal"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <h4>{edu.degree}</h4>
                <p className="institution">{edu.institution}</p>
                <p className="date">{edu.date}</p>
                {edu.gpa && <p className="gpa">{edu.gpa}</p>}
                <p className="note">{edu.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
