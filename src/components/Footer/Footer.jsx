import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faLinkedinIn, faGithub } from "@fortawesome/free-brands-svg-icons";
import { profile } from "../../data/profile";
import "./Footer.scss";

const Footer = () => (
  <footer className="site-footer">
    <div className="container footer-inner">
      <div className="footer-socials">
        <a
          href={profile.social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <FontAwesomeIcon icon={faLinkedinIn} />
        </a>
        <a
          href={profile.social.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <FontAwesomeIcon icon={faGithub} />
        </a>
        <a href={`mailto:${profile.social.email}`} aria-label="Email">
          <FontAwesomeIcon icon={faEnvelope} />
        </a>
      </div>
      <p className="footer-tagline">"{profile.footerTagline}"</p>
      <p className="footer-copy">
        &copy; {new Date().getFullYear()} {profile.fullName}. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
