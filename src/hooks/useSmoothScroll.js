import { useEffect } from 'react'
import Lenis from 'lenis'

export function useSmoothScroll() {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (reduceMotion) return undefined

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1
    })

    let frame

    const raf = (time) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }

    frame = requestAnimationFrame(raf)

    const links = document.querySelectorAll('a[href^="#"]')

    const handleAnchor = (event) => {
      const targetId = event.currentTarget.getAttribute('href')
      const target = document.querySelector(targetId)

      if (!target) return

      event.preventDefault()
      lenis.scrollTo(target, {
        offset: -72,
        duration: 1.1
      })

      history.replaceState(null, '', targetId)
    }

    links.forEach((link) => link.addEventListener('click', handleAnchor))

    return () => {
      cancelAnimationFrame(frame)
      links.forEach((link) => link.removeEventListener('click', handleAnchor))
      lenis.destroy()
    }
  }, [])
}
