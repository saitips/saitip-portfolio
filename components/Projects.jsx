import React from 'react'
import Image from 'next/image';

const projects = [
  {
    number: '01',
    type: 'WORDPRESS · CORPORATE WEBSITE',
    title: 'NexusTech Solutions',
    description:
      'A corporate content website built with WordPress, focusing on a clear content structure, maintainable components, and search-friendly foundations.',
    tags: ['WordPress', 'Custom Theme', 'PHP'],
    thumbnail: 'images/project-nexustech-thumbnail.jpg',
    github: 'https://github.com/sama045/corporate-wp-theme',
    href: 'https://api-nexustech.nichesite.org/',
    linkLabel: 'Live Demo',
  },
  {
    number: '02',
    type: 'NEXT.JS · FRONT-END',
    title: 'Siam Journey',
    description:
      'A responsive travel website concept showcasing reusable page layouts, thoughtful responsive behavior, and an SEO-conscious front-end structure.',
    tags: ['Next.js', 'React', 'SCSS'],
    thumbnail: 'images/project-nexustech-thumbnail.jpg',
    github: 'https://github.com/sama045/corporate-wp-theme',
    href: '#contact',
    linkLabel: 'Live Demo',
  },
  {
    number: '03',
    type: 'WORDPRESS · DEVELOPMENT',
    title: 'GG Arena',
    description:
      'A gaming magazine website concept built with a custom WordPress theme, featuring news, game listings, reviews, and guides. The design uses a neon purple and black esports theme with a modern, futuristic look and a responsive layout for easy browsing on any device.',
    tags: ['WordPress', 'Custom Theme', 'PHP', 'Responsive Design', 'UI Design'],
    thumbnail: 'images/project-nexustech-thumbnail.jpg',
    github: 'https://github.com/sama045/corporate-wp-theme',
    href: 'https://gg-arena.gamer.free/',
    linkLabel: 'Live Demo',
  },
  {
    number: '04',
    type: 'NEXT.JS · PERSONAL PROJECT',
    title: 'Personal Portfolio',
    description:
      'A responsive portfolio website built with Next.js to present my skills, experience, and selected work. Designed with a clean, content-focused layout and attention to readability and SEO.',
    tags: ['Next.js', 'React', 'Responsive Design'],
    thumbnail: 'images/project-portfolio-thumbnail.jpg',
    github: 'https://github.com/sama045/saitip-portfolio',
    href: 'https://saitips-portfolio.vercel.app/',
    linkLabel: 'Live Demo',
  },
];


const Projects = () => {
  return (
    <section id="projects" className="section-wrap">
      <div className="section-kicker"><span>03</span> / SELECTED WORK</div>
      <div  className="section-heading">
      <h2>Projects with<br /><em>purpose.</em></h2>
      <p>A selection of work and concepts.<br/> Selected concept projects exploring clean structure, responsive design, and SEO.</p>
      </div>
      <div className="project-list">
          {projects.map((project) => (
            <article className="project-row" key={project.number}>
              <div className="project-number">{project.number}</div>
              <div className="project-main">
                <p className="project-type">{project.type}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="tag-list">
                  {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </div>
              <div className="project-link"> 
                <a href={project.href} target="_blank" aria-label={`${project.linkLabel}: ${project.title}`}>
                  <img src={project.thumbnail} alt={project.title} />
                </a>             
              <a href={project.github} target="_blank" aria-label={`${project.linkLabel}: ${project.title}`}>
                <b>View Code</b>
              </a> |
              <a href={project.href} target="_blank" aria-label={`${project.linkLabel}: ${project.title}`}>
                <b>{project.linkLabel}</b>
              </a>
              </div>
            </article>
          ))}
        </div>
    </section>
  )
}

export default Projects