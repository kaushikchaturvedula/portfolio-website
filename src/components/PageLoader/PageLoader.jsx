import React from "react";
import "./PageLoader.scss";

/** Themed fallback shown while a lazy route chunk loads. */
const PageLoader = () => (
  <div className="page-loader" role="status" aria-label="Loading">
    <div className="page-loader-orb" />
    <span className="page-loader-text">Loading…</span>
  </div>
);

export default PageLoader;
