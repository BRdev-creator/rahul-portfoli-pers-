export default function Hero({ children }) {
  return (
    <section id="home" className="hero">
      <div className="hero__ambient" aria-hidden="true" />
      <div className="hero__scene-wrap">{children}</div>

      <div className="shell hero__layout">
        <div className="hero__identity">
          <p className="eyebrow hero-motion">
            Rahul Raja · Creative developer
          </p>

          <h1 className="hero__title" aria-label="Engineering ideas. Creating experiences. Building what's next.">
            <span className="hero-motion">Engineering ideas.</span>
            <span className="hero-motion hero__title-accent">
              Creating experiences.
            </span>
            <span className="hero-motion">Building what’s next.</span>
          </h1>

          <p className="hero__summary hero-motion">
            A developer and Mechanical Engineering student exploring web
            systems, game technology, interface design and interactive
            experiences.
          </p>

          <div className="hero__actions hero-motion">
            <a className="button button--primary" href="#projects">
              Explore selected work
              <span aria-hidden="true">↘</span>
            </a>

            <a className="button button--quiet" href="#story">
              Behind the vision
            </a>
          </div>
        </div>

        <div className="hero__index hero-motion" aria-label="Professional focus">
          <span>01</span>
          <p>
            Web development<br />
            Game technology<br />
            Creative engineering
          </p>
        </div>
      </div>

      <a className="hero__scroll" href="#story" aria-label="Continue to Rahul's story">
        <span>Scroll to enter</span>
        <i aria-hidden="true" />
      </a>
    </section>
  )
}
