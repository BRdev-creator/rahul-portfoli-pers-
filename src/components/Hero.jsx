export default function Hero() {
  return <section id="home" className="hero" aria-label="Introduction">
    <div className="hero__bg" aria-hidden="true"><div className="hero__grain" /><div className="hero__glow" /></div>
    <div className="hero__content">
      <p className="hero__eyebrow">Rahul Raja</p>
      <h1 className="hero__title">Building Ideas<br />Into Reality.</h1>
      <p className="hero__lede">Developer. Game Creator. Engineering Student. Exploring the intersection of technology, creativity and interactive experiences.</p>
      <p className="hero__intro">I enjoy turning ideas into working digital experiences across web development, game development, interface design and creative technology.</p>
      <div className="hero__actions"><a href="#projects" className="btn btn--gold">Explore My Work</a><a href="#contact" className="btn btn--ghost">Contact Me</a></div>
    </div>
    <a href="#about" className="hero__scroll" aria-label="Scroll to About"><span className="hero__scroll-line" /><span className="hero__scroll-text">Scroll</span></a>
  </section>
}