import { Suspense, lazy } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Story from './components/Story'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import SceneErrorBoundary from './scenes/SceneErrorBoundary'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { useCinematicMotion } from './hooks/useCinematicMotion'

const HeroScene = lazy(() => import('./scenes/HeroScene'))

export const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'story', label: 'Story' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' }
]

function SceneFallback() {
  return (
    <div className="scene-fallback" aria-hidden="true">
      <span className="scene-fallback__orb" />
      <span className="scene-fallback__ring scene-fallback__ring--one" />
      <span className="scene-fallback__ring scene-fallback__ring--two" />
    </div>
  )
}

export default function App() {
  useSmoothScroll()
  useCinematicMotion()

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <div className="noise" aria-hidden="true" />

      <Navbar items={navigation} />

      <main id="main-content">
        <Hero>
          <SceneErrorBoundary fallback={<SceneFallback />}>
            <Suspense fallback={<SceneFallback />}>
              <HeroScene />
            </Suspense>
          </SceneErrorBoundary>
        </Hero>

        <Story />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer items={navigation} />
    </>
  )
}
