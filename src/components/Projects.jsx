import { useReveal } from '../hooks/useReveal.js'
import { projects } from '../data/projects.js'

function ProjectCard({ project }) {
  const { ref, visible } = useReveal({ threshold: 0.12 })
  return <article ref={ref} className={`reveal ${visible ? 'is-visible' : ''} project`}>
    <div className="project__media">
      {project.image ? <img src={project.image} alt={`${project.title} cover`} loading="lazy" className="project__img" /> : <div className="project__placeholder" role="img" aria-label={`${project.title} visual placeholder`}><span className="project__placeholder-mark">{project.title.charAt(0)}</span><span className="project__placeholder-cat">{project.category}</span></div>}
      <span className={`project__status status--${project.status.toLowerCase().replace(/[^a-z]+/g, '-')}`}>{project.status}</span>
    </div>
    <div className="project__body">
      <p className="project__category">{project.category}</p><h3 className="project__title">{project.title}</h3><p className="project__desc">{project.description}</p>
      <dl className="project__meta"><div><dt>Role</dt><dd>{project.role}</dd></div><div><dt>Tech</dt><dd>{project.tech.join(' · ')}</dd></div></dl>
      {project.url && <a href={project.url} className="project__link" target="_blank" rel="noreferrer">View Project <span aria-hidden="true">→</span></a>}
    </div>
  </article>
}

export default function Projects() {
  return <section id="projects" className="section projects">
    <div className="section__head"><p className="section__kicker">Projects</p><h2 className="section__title">Featured work.</h2><p className="section__sub">Independent games, academic engineering projects and web builds — including work still in development.</p></div>
    <div className="projects__grid">{projects.map((project) => <ProjectCard key={project.id} project={project} />)}</div>
  </section>
}