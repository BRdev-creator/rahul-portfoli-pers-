import { useReveal } from '../hooks/useReveal.js'

const EMAIL = 'brdevteam25@gmail.com'
const LINKEDIN_URL = ''

export default function Contact() {
  const { ref, visible } = useReveal()
  return <section id="contact" className="section contact">
    <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} contact__inner`}>
      <p className="section__kicker">Contact</p><h2 className="contact__title">Have an idea?<br />Let&apos;s build something.</h2>
      <p className="contact__sub">Open to collaborations, game projects and web builds. The fastest way to reach me is by email.</p>
      <div className="contact__actions"><a href={`mailto:${EMAIL}`} className="btn btn--gold">Email Me</a>{LINKEDIN_URL ? <a href={LINKEDIN_URL} className="btn btn--ghost" target="_blank" rel="noreferrer">LinkedIn</a> : <span className="btn btn--ghost is-disabled" aria-disabled="true" title="LinkedIn link coming soon">LinkedIn (soon)</span>}</div>
      <a className="contact__email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
    </div>
  </section>
}