const timeline = [
  {
    period: '2025',
    label: 'Foundation',
    title: 'Higher Secondary Education',
    institution: 'P.A.C.M. Higher Secondary School, Rajapalayam',
    status: 'Completed'
  },
  {
    period: '2026',
    label: 'Current chapter',
    title: 'B.E. Mechanical Engineering',
    institution: 'Ramco Institute of Technology',
    status: 'First year'
  },
  {
    period: '2030',
    label: 'Expected',
    title: 'Undergraduate completion',
    institution: 'B.E. Mechanical Engineering',
    status: 'Expected graduation'
  }
]

export default function Education() {
  return (
    <section id="education" className="education section-space">
      <div className="shell">
        <header className="section-heading section-heading--split" data-reveal>
          <div>
            <p className="eyebrow">Education and growth</p>
            <h2>
              Formal engineering.
              <br />
              <em>Independent exploration.</em>
            </h2>
          </div>

          <p>
            Academic study provides the engineering framework. Independent
            development provides the environment to experiment, build and
            improve through direct practice.
          </p>
        </header>

        <ol className="education__timeline">
          {timeline.map((item) => (
            <li key={`${item.period}-${item.title}`} data-reveal>
              <div className="education__year">{item.period}</div>

              <div className="education__marker" aria-hidden="true">
                <span />
              </div>

              <div className="education__content">
                <p>{item.label}</p>
                <h3>{item.title}</h3>
                <span>{item.institution}</span>
              </div>

              <div className="education__status">{item.status}</div>
            </li>
          ))}
        </ol>

        <div className="education__direction" data-reveal>
          <p>Current direction</p>

          <ul>
            <li>Build stronger React and frontend architecture skills.</li>
            <li>Explore interactive 3D and creative web development.</li>
            <li>Continue learning Unity and real-time experience design.</li>
            <li>Connect engineering thinking with software and design.</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
