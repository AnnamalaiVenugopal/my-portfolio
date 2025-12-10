import React from "react";
import annaImage from "../assets/Annamalai.png";

export default function Hero() {
  return (
    <section className="hero" id="about">
      <div className="hero-inner">
        <div className="hero-content">
          <div className="hero-badge">
            Technical Lead | Full-Stack Developer
          </div>
          <h1>Building Enterprise-Grade Solutions</h1>
          <p className="lead">
            I'm a results-driven Technical Lead with 8+ years of proven
            expertise in Java, React, and microservices architecture. I've led
            cross-functional teams, delivered 20+ features, and improved system
            reliability by 30% at leading tech companies. I transform complex
            requirements into scalable, maintainable solutions that drive
            business impact.
          </p>

          <div className="hero-stats">
            <div className="stat">
              <div className="stat-value">8+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat">
              <div className="stat-value">100+</div>
              <div className="stat-label">Bugs Fixed</div>
            </div>
            <div className="stat">
              <div className="stat-value">20+</div>
              <div className="stat-label">Features Delivered</div>
            </div>
            <div className="stat">
              <div className="stat-value">30%</div>
              <div className="stat-label">Reliability Improvement</div>
            </div>
          </div>

          <div className="contact-summary">
            <a href="mailto:hasanmalai96@gmail.com" className="button primary">
              Get In Touch
            </a>
            <a href="tel:+919489335472" className="button">
              Call Me
            </a>
          </div>

          <div className="contact-info">
            <span>📧 hasanmalai96@gmail.com</span>
            <span>📱 +91 94893 35472</span>
            <span>📍 Tiruppur, India</span>
          </div>
        </div>

        <div className="hero-image-container">
          <img
            src={annaImage}
            alt="Annamalai Venugopal"
            className="hero-image"
          />
        </div>
      </div>
    </section>
  );
}
