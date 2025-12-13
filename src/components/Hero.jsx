import React from "react";
import annaImage from "../assets/Annamalai.png";

export default function Hero() {
  return (
    <section className="hero" id="about">
      <div className="hero-inner">
        <div className="hero-content">
          <div className="hero-badge">
            Senior Java Backend Engineer | Microservices | Cloud
          </div>

          <h1>Building Scalable Backend Systems</h1>

          <p className="lead">
            I’m a Senior Java Backend Engineer with 8+ years of experience
            designing, building, and maintaining enterprise-grade backend
            systems using Java, Spring Boot, and microservices architecture. I
            specialize in scalable, high-availability APIs, distributed systems,
            and cloud-native solutions that meet strict performance,
            reliability, and security requirements.
          </p>

          <div className="hero-stats">
            <div className="stat">
              <div className="stat-value">8+</div>
              <div className="stat-label">Years Backend Experience</div>
            </div>
            <div className="stat">
              <div className="stat-value">50+</div>
              <div className="stat-label">Production Issues Resolved</div>
            </div>
            <div className="stat">
              <div className="stat-value">20+</div>
              <div className="stat-label">Backend Features Delivered</div>
            </div>
            <div className="stat">
              <div className="stat-value">30%</div>
              <div className="stat-label">System Reliability Improved</div>
            </div>
          </div>

          <div className="contact-summary">
            <a href="mailto:hasanmalai96@gmail.com" className="button primary">
              Contact Me
            </a>
            <a href="tel:+919489335472" className="button">
              Call
            </a>
          </div>

          <div className="contact-info">
            <span>📧 hasanmalai96@gmail.com</span>
            <span>📱 +91 94893 35472</span>
            <span>📍 Open to Dubai, UAE</span>
          </div>
        </div>

        <div className="hero-image-container">
          <img
            src={annaImage}
            alt="Annamalai Venugopal - Senior Java Backend Engineer"
            className="hero-image"
          />
        </div>
      </div>
    </section>
  );
}
