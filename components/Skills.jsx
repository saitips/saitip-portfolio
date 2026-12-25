import React from 'react'

const skills = [
  { title: 'WordPress', detail: 'Custom themes, custom functions, CMS development' },
  { title: 'Front-end', detail: 'HTML5, CSS3, SCSS, JavaScript, responsive UI' },
  { title: 'Modern stack', detail: 'React.js, Next.js, component-based development' },
  { title: 'Technical SEO', detail: 'On-page SEO, metadata, sitemap, Search Console' },
  { title: 'Analytics', detail: 'GTM setup, GA / UA tracking, GA4 event tracking' },
  { title: 'Web operations', detail: 'Cloudflare, domain management, hosting fundamentals' },
];

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <div className="section-wrap">
        <div className="section-kicker"><span>02</span> / WHAT I DO</div>
        <div className="section-heading">
          <h2>Skills & <em>toolkit.</em></h2>
          <p>A practical mix of development skills and tools<br /> for building and improving websites.</p>
        </div>
        <div className="skills-grid">
            {skills.map((skill, index) => (
              <article className="skill-card" key={skill.title}>
                <span className="card-index">0{index + 1}</span>
                <h3>{skill.title}</h3>
                <p>{skill.detail}</p>
                <span className="card-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
      </div>
    </section>
  )
}

export default Skills