import { useEffect, useMemo, useState } from 'react'
import { useActiveSection } from '../hooks/useActiveSection'

export default function Navbar({ items }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const ids = useMemo(() => items.map((item) => item.id), [items])
  const activeSection = useActiveSection(ids)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)

    update()
    window.addEventListener('scroll', update, { passive: true })

    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)

    return () => document.body.classList.remove('menu-open')
  }, [open])

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)

    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__inner">
        <a className="nav__brand" href="#home" onClick={() => setOpen(false)}>
          <span className="nav__brand-mark">RR</span>
          <span className="nav__brand-name">Rahul Raja</span>
        </a>

        <nav className="nav__desktop" aria-label="Primary navigation">
          {items.map((item) => (
            <a
              className={`nav__link ${
                activeSection === item.id ? 'is-active' : ''
              }`}
              href={`#${item.id}`}
              key={item.id}
              aria-current={
                activeSection === item.id ? 'location' : undefined
              }
            >
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <a className="nav__contact" href="mailto:brdevteam25@gmail.com">
          Start a conversation
        </a>

        <button
          className={`nav__toggle ${open ? 'is-open' : ''}`}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          onClick={() => setOpen((current) => !current)}
        >
          <span />
          <span />
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={`mobile-nav ${open ? 'is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!open}
      >
        <div className="mobile-nav__inner">
          <p className="mobile-nav__label">Navigate</p>

          {items.map((item, index) => (
            <a
              href={`#${item.id}`}
              key={item.id}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
            >
              <span>0{index + 1}</span>
              {item.label}
            </a>
          ))}

          <a
            className="mobile-nav__email"
            href="mailto:brdevteam25@gmail.com"
            tabIndex={open ? 0 : -1}
          >
            brdevteam25@gmail.com
          </a>
        </div>
      </nav>
    </header>
  )
}
