import React from 'react'

const experiences = [
  {
    role: 'Technical Lead',
    company: 'Wipro India, Chennai',
    period: 'Aug 2024 - Present',
    description: 'Leading enterprise platform development and innovation',
    bullets: [
      '🚀 Led enhancement and maintenance for a microservices-based enterprise platform serving thousands of users worldwide',
      '✨ Delivered 20+ feature enhancements and resolved 50+ critical bugs, achieving 30% improvement in system reliability',
      '🤝 Coordinated cross-functional teams across multiple time zones for seamless integration and zero-downtime deployments',
      '📈 Mentored junior developers and established best practices in code quality and architecture'
    ]
  },
  {
    role: 'Senior Consultant',
    company: 'Capgemini India, Bengaluru',
    period: 'Mar 2022 - Aug 2024',
    description: 'Delivered innovative solutions for global clients',
    bullets: [
      '🎯 Led Sony\'s Digibot project - a customer support chatbot with dual UIs (Angular admin + React customer interface) serving 10k+ users',
      '🌍 Collaborated directly with Japanese clients to understand requirements and deliver culturally-tailored solutions',
      '⚡ Implemented CI/CD pipelines with Jenkins and Docker, reducing deployment time by 40% and improving team velocity',
      '🔧 Worked on SAP SuccessFactors platform, fixing critical bugs affecting HR operations for enterprise clients'
    ]
  },
  {
    role: 'Associate Software Developer → Senior Associate',
    company: 'Exterro R&D, Coimbatore',
    period: 'May 2017 - Feb 2022',
    description: 'Built core modules for litigation management platform',
    bullets: [
      '📚 Architected ECA/Collections and ESI Vault modules - enabling attorneys to manage 100k+ legal documents efficiently',
      '🔍 Developed Smart Review using ML techniques to intelligently cluster and categorize files, improving review efficiency by 35%',
      '🏗️ Led migration of legacy systems to microservices architecture, improving scalability and system performance',
      '🐛 Resolved critical production issues ensuring 99.9% uptime for legal teams relying on the platform'
    ]
  }
]

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <h2>💼 Professional Experience</h2>
      <div className="experience-list">
        {experiences.map((e, idx) => (
          <div className="experience-item" key={idx}>
            <div className="exp-head">
              <div className="exp-title-group">
                <h3>{e.role}</h3>
                <p className="exp-description">{e.description}</p>
              </div>
              <div className="exp-meta">
                <div className="company">{e.company}</div>
                <div className="period">{e.period}</div>
              </div>
            </div>
            <ul className="achievements">
              {e.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
