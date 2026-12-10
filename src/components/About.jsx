import { useReveal } from '../hooks/useReveal.js'

export default function About() {
  const { ref, visible } = useReveal()
  const interests = ['Web development', 'Game development', 'Interactive experiences', 'UI/UX & interface design', 'Creative technology', 'Problem-solving & experimentation']
  return <section id="about" className="section about">
    <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} about__grid`}>
      <div className="about__head"><p className="section__kicker">About</p><h2 className="section__title">An ambitious developer who learns by building.</h2></div>
      <div className="about__body">
        <p>I like experimenting with ideas, solving technical problems and developing interactive experiences — taking projects from concept to working reality. Most of what I know comes from building practical projects and iterating until they feel right.</p>
        <p>My work spans web development, game development and interface design, with a growing interest in creative technology. I care about how things look, how they feel to use, and how cleanly they are built.</p>
        <p className="about__note">Alongside this, I am a first-year B.E. Mechanical Engineering student at Ramco Institute of Technology — an engineering foundation that shapes how I approach structure, systems and problem-solving.</p>
        <ul className="about__tags" aria-label="Areas of interest">{interests.map((item) => <li key={item} className="about__tag">{item}</li>)}</ul>
      </div>
    </div>
  </section>
}