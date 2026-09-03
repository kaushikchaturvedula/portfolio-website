import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowUpRightFromSquare,
  faArrowRightLong,
  faFlaskVial,
} from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { research } from "../../../data/research";
import useReveal from "../../../hooks/useReveal";
import "./ResearchList.scss";

// A headline figure: either a before → after pair or a single signed delta.
// Values wear text tokens; only the arrow carries the accent, so the number
// never depends on colour to be read.
const ResultTile = ({ result }) => (
  <div className="result-tile">
    <span className="result-label">{result.label}</span>

    <span className="result-value">
      {result.delta ? (
        result.delta
      ) : (
        <>
          <span className="result-from">{result.from}</span>
          {/* The arrow is a decorative SVG and is hidden from screen readers,
              so the before/after relation is carried in text instead. */}
          <FontAwesomeIcon icon={faArrowRightLong} className="result-arrow" />
          <span className="sr-only"> improved to </span>
          <span className="result-to">{result.to}</span>
        </>
      )}
    </span>

    {(result.test || result.p) && (
      <span className="result-test">
        {result.test}
        {result.test && result.p && " · "}
        {result.p}
      </span>
    )}
  </div>
);

const ResearchList = () => {
  const revealRef = useReveal();

  return (
    <section className="section research-section" ref={revealRef}>
      <div className="container">
        <span className="section-eyebrow reveal">Research</span>
        <h2 className="section-title reveal">Research &amp; Publications</h2>
        <p className="section-lead reveal">
          Studies I run end to end — hypothesis, harness, and the results that
          did not go my way alongside the ones that did.
        </p>

        <div className="research-list">
          {research.map((paper, index) => (
            <article
              key={paper.id}
              className="research-card reveal"
              style={{
                "--accent": paper.accent || "#a78bfa",
                transitionDelay: `${Math.min(index, 4) * 0.08}s`,
              }}
            >
              <header className="research-head">
                <div className="research-icon" aria-hidden="true">
                  <FontAwesomeIcon icon={paper.icon || faFlaskVial} />
                </div>
                <div>
                  <h3 className="research-title">{paper.title}</h3>
                  {paper.tagline && (
                    <p className="research-tagline">{paper.tagline}</p>
                  )}
                </div>
              </header>

              <div className="research-brief">
                {paper.figure && (
                  <figure className="research-figure">
                    {/* The artwork is decoration: it is scrimmed like
                        .project-visual, carries no caption, and whatever it
                        depicts is already stated by the h3, the tagline and
                        the summary that sit beside it — so it defaults to
                        alt="" rather than restating them. `figureAlt` is the
                        opt-in for a future entry whose figure is a real chart
                        carrying something the prose does not. It must never
                        fall back to the title, which would hand the image a
                        verbatim duplicate of its own h3. */}
                    <img
                      src={paper.figure}
                      alt={paper.figureAlt || ""}
                      loading="lazy"
                    />
                  </figure>
                )}
                <p className="research-summary">{paper.summary}</p>
              </div>

              {paper.results?.length > 0 && (
                <div className="research-results">
                  <h4 className="results-heading">
                    Headline results
                    {paper.resultsLead && (
                      <span className="results-lead">
                        {" "}
                        · {paper.resultsLead}
                      </span>
                    )}
                  </h4>
                  <div className="results-row">
                    {paper.results.map((result) => (
                      <ResultTile key={result.label} result={result} />
                    ))}
                  </div>
                </div>
              )}

              {paper.finding && (
                // A plain div, deliberately: the reported negative result is a
                // primary finding scoping the headline results above it, not
                // content "tangentially related" to the card, so <aside> would
                // misdescribe it — and an unnamed <aside> inside <article> maps
                // to role=generic anyway, so it would only risk an unlabelled
                // complementary landmark per card on older role mappings.
                <div className="research-finding">
                  {/* A heading, not a styled span: this label names the prose
                      below it exactly as "Headline results" names its tiles, so
                      it sits at the same h4 level under the card's h3. Without
                      it the callout is unreachable by heading navigation and
                      the label/prose relationship is carried by weight and
                      case alone. */}
                  <h4 className="finding-label">{paper.finding.label}</h4>
                  <p>{paper.finding.text}</p>
                </div>
              )}

              {paper.methods?.length > 0 && (
                <div className="research-methods">
                  {paper.methods.map((method) => (
                    <span key={method} className="method-tag">
                      {method}
                    </span>
                  ))}
                </div>
              )}

              {paper.repo && (
                <div className="research-links">
                  {/* The visible label has to survive verbatim into the
                      accessible name (WCAG 2.5.3 Label in Name), so the
                      ampersand is kept rather than spelled out as "and". */}
                  <a
                    href={paper.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="research-link"
                    aria-label={`${paper.title} — code & paper`}
                  >
                    <FontAwesomeIcon icon={faGithub} />
                    Code &amp; Paper
                    <FontAwesomeIcon
                      icon={faArrowUpRightFromSquare}
                      className="link-ext"
                    />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResearchList;
