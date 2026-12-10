import { useReveal } from '../hooks/useReveal.js'

const timeline = [
  { period: '2025', title: 'Higher Secondary Education Completed', detail: 'P.A.C.M. Hr. Sec. School, Rajapalayam.', kind: 'Education' },
  { period: '2026 – 2030', title: 'B.E. Mechanical Engineering', detail: 'Ramco Institute of Technology (expected graduation 2030).', kind: 'Education' },
  { period: 'Academic', title: 'Team Lead — SIDP Sleep Detection Monitoring System', detail: 'Coordinated planning and execution for a collaborative academic project.', kind: 'Leadership' },
  { period: 'Academic', title: 'Team Lead, Designer & Planner — eVTOL Drone (IDC)', detail: 'Led design, planning, coordination and finalization of the drone project.', kind: 'Leadership' },
  { period: 'Independent', title: 'Developed & Published Lumen Drift', detail: 'Built in Unity and released under CROWNSHARD.', kind: 'Independent' },
  { period: 'Ongoing', title: 'Building Across Web, Unity & Creative Design', detail: 'Continuously developing practical projects and expanding my craft.', kind: 'Independent' }
]

export default function Experience() {
  const { ref, visible } = useReveal()
  return <section id="experience" className="section experience">
    <div className="section__head"><p className="section__kicker">Experience</p><h2 className="section__title">Education &amp; leadership.</h2></div>
    <ol ref={ref} className={`reveal ${visible ? 'is-visible' : ''} timeline`}>
      {timeline.map((item, i) => <li key={i} className="timeline__item"><span className="timeline__dot" aria-hidden="true" /><div className="timeline__content"><div className="timeline__top"><span className="timeline__period">{item.period}</span><span className={`timeline__kind kind--${item.kind.toLowerCase()}`}>{item.kind}</span></div><h3 className="timeline__title">{item.title}</h3><p className="timeline__detail">{item.detail}</p></div></li>)}
    </ol>
  </section>
}