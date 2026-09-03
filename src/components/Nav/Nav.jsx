import React, { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRocket, faBars, faTimes } from "@fortawesome/free-solid-svg-icons";
import { faLinkedinIn, faGithub } from "@fortawesome/free-brands-svg-icons";
import { profile } from "../../data/profile";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import "./Nav.scss";

const NAV_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/experience", label: "Experience" },
  { to: "/research", label: "Research" },
  { to: "/projects", label: "Projects" },
  { to: "/skills", label: "Skills" },
  { to: "/contact", label: "Contact" },
];

const Nav = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMenu = () => setIsMobileMenuOpen(false);
  const toggleMenu = () => setIsMobileMenuOpen((open) => !open);

  // Close the menu when clicking outside the nav
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleClickOutside = (event) => {
      if (!event.target.closest(".main-nav")) closeMenu();
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [isMobileMenuOpen]);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay" onClick={closeMenu} />
      )}

      <nav className="main-nav">
        <Link to="/" className="nav-brand" onClick={closeMenu}>
          <FontAwesomeIcon icon={faRocket} className="nav-brand-icon" />
          <span>{profile.firstName}</span>
        </Link>

        {/* Mobile copy: lives outside the collapsible panel so the switch
            stays reachable while the menu is closed. */}
        <ThemeToggle className="theme-toggle-mobile" />

        <button
          className="mobile-menu-toggle"
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={isMobileMenuOpen}
        >
          <FontAwesomeIcon icon={isMobileMenuOpen ? faTimes : faBars} />
        </button>

        <div className={`nav-panel ${isMobileMenuOpen ? "nav-panel-open" : ""}`}>
          <ul className="nav-links">
            {NAV_LINKS.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : ""}`
                  }
                  onClick={closeMenu}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          <ThemeToggle className="theme-toggle-desktop" />

          <div className="nav-socials">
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
          </div>
        </div>
      </nav>
    </>
  );
};

export default Nav;
