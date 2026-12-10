import { useReveal } from '../hooks/useReveal.js'
import { skillGroups } from '../data/skills.js'

export default function Skills() {
  const { ref, visible } = useReveal()
  return <section id="skills" className="section skills">
    <div className="section__head"><p className="section__kicker">Skills</p><h2 className="section__title">Tools &amp; technologies I build with.</h2></div>
    <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} skills__grid`}>
      {skillGroups.map((group) => <article key={group.title} className="skill-card"><h3 className="skill-card__title">{group.title}</h3><ul className="skill-card__list">{group.items.map((item) => <li key={item} className="skill-card__item">{item}</li>)}</ul></article>)}
    </div>
  </section>
}