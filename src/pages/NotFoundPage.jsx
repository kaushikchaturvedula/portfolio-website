import React from "react";
import { Link } from "react-router-dom";
import "./NotFoundPage.scss";

const NotFoundPage = () => (
  <section className="section notfound-section">
    <div className="container notfound-inner">
      <p className="notfound-code">404</p>
      <h1 className="notfound-title">Page not found</h1>
      <p className="notfound-text">
        This route returned an empty set. Let's get you back to known territory.
      </p>
      <Link to="/" className="btn btn-primary">
        Back to Home
      </Link>
    </div>
  </section>
);

export default NotFoundPage;
