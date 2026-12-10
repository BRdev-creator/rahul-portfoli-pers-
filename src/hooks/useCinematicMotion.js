import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useCinematicMotion() {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (reduceMotion) {
      gsap.set('[data-reveal]', {
        opacity: 1,
        y: 0,
        clipPath: 'inset(0% 0% 0% 0%)'
      })

      return undefined
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        '.hero-motion',
        {
          opacity: 0,
          y: 36
        },
        {
          opacity: 1,
          y: 0,
          duration: 1.25,
          stagger: 0.11,
          ease: 'power3.out',
          delay: 0.2
        }
      )

      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.fromTo(
          element,
          {
            opacity: 0,
            y: 46
          },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 86%',
              once: true
            }
          }
        )
      })

      gsap.utils.toArray('[data-parallax]').forEach((element) => {
        const speed = Number(element.dataset.parallax || 10)

        gsap.to(element, {
          yPercent: speed,
          ease: 'none',
          scrollTrigger: {
            trigger: element,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
          }
        })
      })
    })

    return () => {
      context.revert()
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])
}
