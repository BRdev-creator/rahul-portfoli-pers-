import { projects } from '../data/projects'

function CrownVisual() {
  return (
    <div className="project-visual project-visual--crown" aria-hidden="true">
      <div className="crown-symbol">
        <span />
        <span />
        <span />
      </div>

      <p>CROWNSHARD</p>
      <small>Games · Worlds · Digital Identity</small>
    </div>
  )
}

function LanguageVisual() {
  return (
    <div className="project-visual project-visual--language" aria-hidden="true">
      <div className="language-interface">
        <div className="language-interface__top">
          <span>Progress path</span>
          <span>A1 → C2</span>
        </div>

        <p>Good evening, Rahul.</p>
        <strong>What would you like to practise?</strong>

        <div className="language-interface__paths">
          <i />
          <i />
          <i />
          <i />
        </div>

        <div className="language-interface__prompt">
          Ask your AI tutor
        </div>
      </div>
    </div>
  )
}

function ProjectArtwork({ project }) {
  if (project.image) {
    return (
      <img
        className="project__image"
        src={project.image}
        alt={`${project.title} project cover`}
        loading="lazy"
        width="1600"
        height="1000"
      />
    )
  }

  return project.visual === 'crown' ? <CrownVisual /> : <LanguageVisual />
}

export default function Projects() {
  return (
    <section id="projects" className="projects section-space">
      <div className="shell">
        <header className="section-heading section-heading--split" data-reveal>
          <div>
            <p className="eyebrow">Selected work</p>
            <h2>
              Two ideas.
              <br />
              <em>Two different worlds.</em>
            </h2>
          </div>

          <p>
            A focused selection showing Rahul’s interest in brand-led creative
            technology and structured product experiences.
          </p>
        </header>

        <div className="projects__list">
          {projects.map((project) => (
            <article
              className={`project project--${project.slug}`}
              key={project.slug}
              data-reveal
            >
              <div className="project__art">
                <ProjectArtwork project={project} />

                <span className="project__status">
                  {project.status}
                </span>
              </div>

              <div className="project__content">
                <div className="project__number">{project.number}</div>

                <div>
                  <p className="eyebrow">{project.eyebrow}</p>
                  <h3>{project.title}</h3>
                  <p className="project__statement">{project.statement}</p>
                  <p className="project__description">{project.description}</p>
                </div>

                <dl className="project__details">
                  <div>
                    <dt>Role</dt>
                    <dd>{project.role}</dd>
                  </div>

                  <div>
                    <dt>Built with</dt>
                    <dd>{project.technologies.join(' · ')}</dd>
                  </div>
                </dl>

                {project.url ? (
                  <a
                    className="project__link"
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Visit project
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <p className="project__link project__link--disabled">
                    Case study link coming later
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
