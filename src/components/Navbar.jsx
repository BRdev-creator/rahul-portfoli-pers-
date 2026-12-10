import { useEffect, useState } from 'react'
import { useActiveSection } from '../hooks/useReveal.js'

export default function Navbar({ sections }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(sections.map((s) => s.id))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
    <div className="nav__inner">
      <a href="#home" className="nav__brand" onClick={() => setOpen(false)}>RAHUL RAJA</a>
      <nav className="nav__links" aria-label="Primary">
        {sections.map((s) => <a key={s.id} href={`#${s.id}`} className={`nav__link ${active === s.id ? 'is-active' : ''}`} aria-current={active === s.id ? 'page' : undefined}>{s.label}</a>)}
      </nav>
      <button className={`nav__toggle ${open ? 'is-open' : ''}`} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((v) => !v)}>
        <span /><span /><span />
      </button>
    </div>
    <nav id="mobile-menu" className={`nav__mobile ${open ? 'is-open' : ''}`} aria-label="Mobile" hidden={!open}>
      {sections.map((s) => <a key={s.id} href={`#${s.id}`} className={`nav__mobile-link ${active === s.id ? 'is-active' : ''}`} onClick={() => setOpen(false)}>{s.label}</a>)}
    </nav>
  </header>
}