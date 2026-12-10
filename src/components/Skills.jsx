import { useState } from 'react'
import { skillGroups } from '../data/skills'

export default function Skills() {
  const [active, setActive] = useState(0)
  const selected = skillGroups[active]

  return (
    <section id="skills" className="skills section-space">
      <div className="shell">
        <header className="section-heading section-heading--split" data-reveal>
          <div>
            <p className="eyebrow">Capabilities</p>
            <h2>
              A growing technical
              <br />
              <em>and creative toolkit.</em>
            </h2>
          </div>

          <p>
            These are tools Rahul actively works with and continues to develop.
            No invented ratings or artificial proficiency scores.
          </p>
        </header>

        <div className="skills__experience" data-reveal>
          <div className="skills__orbit" aria-hidden="true">
            <span className="skills__orbit-ring skills__orbit-ring--one" />
            <span className="skills__orbit-ring skills__orbit-ring--two" />
            <span className="skills__orbit-core">
              {selected.number}
            </span>
          </div>

          <div
            className="skills__selector"
            role="tablist"
            aria-label="Skill groups"
          >
            {skillGroups.map((group, index) => (
              <button
                key={group.number}
                type="button"
                role="tab"
                aria-selected={active === index}
                aria-controls="skill-panel"
                className={active === index ? 'is-active' : ''}
                onClick={() => setActive(index)}
              >
                <span>{group.number}</span>
                {group.label}
              </button>
            ))}
          </div>

          <article
            id="skill-panel"
            className="skills__panel"
            role="tabpanel"
            key={selected.number}
          >
            <p className="skills__panel-number">{selected.number}</p>
            <h3>{selected.label}</h3>
            <p>{selected.description}</p>

            <ul>
              {selected.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}
