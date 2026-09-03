import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSun, faMoon } from "@fortawesome/free-solid-svg-icons";
import useTheme from "../../hooks/useTheme";
import "./ThemeToggle.scss";

/**
 * Segmented light/dark switch. Both destinations stay visible and the knob
 * slides behind the active one, so the control reads as a state rather than
 * as a mystery button.
 */
const ThemeToggle = ({ className = "" }) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark mode"
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`theme-toggle ${className}`.trim()}
      onClick={toggleTheme}
    >
      <span
        className="theme-toggle-knob"
        data-theme={isDark ? "dark" : "light"}
        aria-hidden="true"
      />
      <span className="theme-toggle-slot" data-active={!isDark} aria-hidden="true">
        <FontAwesomeIcon icon={faSun} />
      </span>
      <span className="theme-toggle-slot" data-active={isDark} aria-hidden="true">
        <FontAwesomeIcon icon={faMoon} />
      </span>
    </button>
  );
};

export default ThemeToggle;
