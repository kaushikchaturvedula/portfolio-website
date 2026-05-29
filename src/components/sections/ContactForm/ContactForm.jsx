import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import { faLinkedinIn, faGithub } from "@fortawesome/free-brands-svg-icons";
import { profile } from "../../../data/profile";
import useReveal from "../../../hooks/useReveal";
import "./ContactForm.scss";

const ContactForm = () => {
  const revealRef = useReveal();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");
    try {
      const response = await fetch(
        `${process.env.REACT_APP_BACKEND_URL}/api/contact`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );
      if (response.ok) {
        setStatus("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("Failed to send message. Please try again.");
      }
    } catch (err) {
      setStatus("Failed to send message. Please try again.");
    }
  };

  return (
    <section className="section contact-section" ref={revealRef}>
      <div className="container">
        <span className="section-eyebrow reveal">Contact</span>
        <h2 className="section-title reveal">Let's Build Something</h2>

        <div className="contact-grid">
          <div className="contact-info reveal">
            <h3>Get in touch</h3>
            <p>
              I'm always up for conversations about inference systems, voice
              agents, RAG architectures, or interesting AI problems. Reach out
              and let's talk.
            </p>

            <div className="contact-methods">
              <a href={`mailto:${profile.social.email}`} className="contact-method">
                <FontAwesomeIcon icon={faEnvelope} />
                {profile.social.email}
              </a>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-method"
              >
                <FontAwesomeIcon icon={faLinkedinIn} />
                LinkedIn Profile
              </a>
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-method"
              >
                <FontAwesomeIcon icon={faGithub} />
                GitHub Profile
              </a>
            </div>
          </div>

          <form className="contact-form reveal" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your name"
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="What's on your mind?"
                rows="5"
              />
            </div>
            <button type="submit" className="submit-button">
              Send Message <FontAwesomeIcon icon={faPaperPlane} />
            </button>
            {status && <p className="status-message">{status}</p>}
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
