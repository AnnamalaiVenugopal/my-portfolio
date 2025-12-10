import React from 'react'

const skillCategories = [
  {
    category: '🎯 Backend & Architecture',
    skills: [
      { name: 'Java', logo: '☕' },
      { name: 'Spring Boot', logo: '🍃' },
      { name: 'Microservices', logo: '🏗️' },
      { name: 'RESTful APIs', logo: '🔌' },
      { name: 'Design Patterns', logo: '🎨' }
    ]
  },
  {
    category: '🎨 Frontend & UI',
    skills: [
      { name: 'React', logo: '⚛️' },
      { name: 'Angular', logo: '🔴' },
      { name: 'JavaScript', logo: '📜' },
      { name: 'HTML/CSS', logo: '🎨' },
      { name: 'Responsive Design', logo: '📱' }
    ]
  },
  {
    category: '🗄️ Data & Storage',
    skills: [
      { name: 'MySQL', logo: '🐬' },
      { name: 'MongoDB', logo: '🍃' },
      { name: 'Redis', logo: '📍' },
      { name: 'Cassandra', logo: '📊' },
      { name: 'SQL Server', logo: '🗄️' },
      { name: 'Solr', logo: '🔍' }
    ]
  },
  {
    category: '🚀 DevOps & Tools',
    skills: [
      { name: 'Docker', logo: '🐳' },
      { name: 'Kubernetes', logo: '☸️' },
      { name: 'Jenkins', logo: '🔧' },
      { name: 'CI/CD', logo: '⚙️' },
      { name: 'GitHub', logo: '🐙' },
      { name: 'SVN', logo: '📦' }
    ]
  },
  {
    category: '☁️ Cloud Platforms',
    skills: [
      { name: 'AWS', logo: '☁️' },
      { name: 'Cloud Architecture', logo: '🏛️' },
      { name: 'Scalability', logo: '📈' }
    ]
  },
  {
    category: '💡 Specialties',
    skills: [
      { name: 'Machine Learning', logo: '🧠' },
      { name: 'Enterprise Solutions', logo: '🏢' },
      { name: 'Team Leadership', logo: '👥' },
      { name: 'System Design', logo: '📐' }
    ]
  }
]

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <h2>⚙️ Technical Expertise</h2>
      <p className="section-intro">Full-stack capabilities with deep expertise in enterprise-scale systems and modern web technologies</p>
      <div className="skills-grid">
        {skillCategories.map((group, idx) => (
          <div className="skill-group" key={idx}>
            <h3>{group.category}</h3>
            <div className="skill-tags">
              {group.skills.map((skill, i) => (
                <span className="skill-tag" key={i}>
                  <span className="skill-logo">{skill.logo}</span>
                  <span className="skill-name">{skill.name}</span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
