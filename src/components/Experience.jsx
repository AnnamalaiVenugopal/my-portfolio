import React from 'react'

const experiences = [
  {
    role: 'Technical Lead – Backend Engineering',
    company: 'Wipro Technologies, Chennai',
    period: 'Aug 2024 - Present',
    description: 'Leading backend development for enterprise-scale platforms',
    bullets: [
      'Led design, enhancement, and maintenance of Java Spring Boot microservices powering an enterprise platform used by thousands of users',
      'Built and optimized RESTful APIs with focus on performance, scalability, reliability, and fault tolerance',
      'Delivered 20+ backend feature enhancements and resolved 50+ critical production issues, improving system reliability by 30%',
      'Worked closely with cross-functional teams to ensure smooth releases, zero-downtime deployments, and production stability',
      'Enforced clean code practices, SOLID principles, and backend architecture standards across services'
    ]
  },
  {
    role: 'Senior Consultant – Backend Engineer',
    company: 'Capgemini, Bengaluru',
    period: 'Mar 2022 - Aug 2024',
    description: 'Backend engineering for global enterprise clients',
    bullets: [
      'Developed and enhanced backend services using Java, Spring Boot, and REST APIs for enterprise-scale applications',
      'Key contributor to Sony DigiBot platform, designing backend systems supporting high concurrent user traffic',
      'Collaborated directly with international (Japanese) stakeholders to translate business requirements into backend solutions',
      'Implemented CI/CD pipelines using Jenkins and Docker, reducing deployment time by 40% and improving release reliability',
      'Focused on backend performance tuning, stability, and production issue resolution'
    ]
  },
  {
    role: 'Senior Associate Software Engineer',
    company: 'Exterro R&D, Coimbatore',
    period: 'May 2017 - Feb 2022',
    description: 'Backend development for data-intensive enterprise platforms',
    bullets: [
      'Developed Java-based backend modules for litigation, compliance, and document management platforms',
      'Built backend services handling large-scale file processing, search, filtering, and production workflows',
      'Played a key role in migrating legacy monolithic systems to microservices architecture',
      'Integrated backend services with SQL Server, MongoDB, Cassandra, and Redis',
      'Resolved critical production issues and supported high-availability systems with 99.9% uptime'
    ]
  }
]

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <h2>Professional Experience</h2>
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
