import React from 'react'

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <h2>📞 Let's Connect</h2>
      <p className="contact-intro">I'm always interested in hearing about interesting projects and opportunities. Feel free to reach out!</p>
      
      <div className="contact-grid">
        <div className="contact-card">
          <div className="contact-icon">📧</div>
          <h3>Email</h3>
          <a href="mailto:hasanmalai96@gmail.com" className="contact-link">hasanmalai96@gmail.com</a>
          <p>Fastest way to reach me</p>
        </div>

        <div className="contact-card">
          <div className="contact-icon">📱</div>
          <h3>Phone</h3>
          <a href="tel:+919489335472" className="contact-link">+91 94893 35472</a>
          <p>Available for calls and chats</p>
        </div>

        <div className="contact-card">
          <div className="contact-icon">📍</div>
          <h3>Location</h3>
          <p className="contact-link">Tiruppur, India</p>
          <p>Open to remote opportunities</p>
        </div>

        <div className="contact-card">
          <div className="contact-icon">🌍</div>
          <h3>Relocation</h3>
          <p className="contact-link">Open Worldwide</p>
          <p>Ready to relocate anywhere globally</p>
        </div>
      </div>

      <div className="cta-section">
        <h3>What I'm looking for</h3>
        <ul className="opportunity-list">
          <li>✓ Technical Lead roles in innovative organizations</li>
          <li>✓ Full-stack development projects with impact</li>
          <li>✓ Opportunities to mentor and grow teams</li>
          <li>✓ Remote or hybrid positions</li>
          <li>✓ Consulting and freelance engagements</li>
        </ul>
      </div>

      <div className="action-buttons">
        <a href="mailto:hasanmalai96@gmail.com?subject=Opportunity%20-%20Let's%20Talk" className="button primary">Send Me an Email</a>
        <a href="tel:+919489335472" className="button">Call Me Now</a>
      </div>
    </section>
  )
}
