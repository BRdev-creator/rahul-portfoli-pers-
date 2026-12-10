const chapters = [
  {
    number: '01',
    period: '2025',
    title: 'A foundation completed.',
    text:
      'Rahul completed his Higher Secondary Education at P.A.C.M. Higher Secondary School in Rajapalayam. This chapter established the academic foundation for the engineering and technology work that followed.'
  },
  {
    number: '02',
    period: '2026',
    title: 'Engineering becomes the framework.',
    text:
      'He began pursuing a B.E. in Mechanical Engineering at Ramco Institute of Technology. The course adds systems thinking, structure and an engineering perspective to his software and design interests.'
  },
  {
    number: '03',
    period: 'Now',
    title: 'Learning moves beyond the classroom.',
    text:
      'Web development, game development and interface design have become practical ways to test ideas. Each build is an opportunity to solve a new problem and turn an abstract concept into something people can experience.'
  }
]

function PortraitPlaceholder({ label, className = '' }) {
  return (
    <div
      className={`portrait-placeholder ${className}`}
      role="img"
      aria-label={`Placeholder for ${label}`}
    >
      <span>Personal photograph</span>
      <strong>{label}</strong>
      <small>Replace with a real image of Rahul</small>
    </div>
  )
}

export default function Story() {
  return (
    <section id="story" className="story section-space">
      <div className="shell">
        <header className="section-heading story__heading" data-reveal>
          <p className="eyebrow">Behind the vision</p>

          <h2>
            Engineering thinking.
            <br />
            <em>Creative instinct.</em>
          </h2>

          <p>
            Rahul Raja is a first-year Mechanical Engineering student who
            learns through practical development. His direction sits between
            engineering, software, visual design and interactive technology.
          </p>
        </header>

        <div className="story__portrait-composition" data-reveal>
          <PortraitPlaceholder
            label="Portrait 01"
            className="portrait-placeholder--primary"
          />

          <PortraitPlaceholder
            label="Portrait 02"
            className="portrait-placeholder--secondary"
          />

          <p className="story__quote" data-parallax="-7">
            “Turn the idea into something that can be tested, experienced and
            improved.”
          </p>
        </div>

        <div className="story__chapters">
          {chapters.map((chapter) => (
            <article className="story-chapter" data-reveal key={chapter.number}>
              <div className="story-chapter__meta">
                <span>{chapter.number}</span>
                <span>{chapter.period}</span>
              </div>

              <h3>{chapter.title}</h3>
              <p>{chapter.text}</p>
            </article>
          ))}
        </div>

        <div className="story__manifesto" data-reveal>
          <p>Not a finished identity.</p>
          <h3>
            A direction being built through experiments, working systems and
            increasingly ambitious digital experiences.
          </h3>
        </div>
      </div>
    </section>
  )
}
