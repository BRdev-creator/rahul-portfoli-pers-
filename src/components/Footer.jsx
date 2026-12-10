export default function Footer({ sections }) {
  const year = new Date().getFullYear()
  return <footer className="footer">
    <div className="footer__inner">
      <a href="#home" className="footer__brand">RAHUL RAJA</a>
      <nav className="footer__nav" aria-label="Footer">{sections.map((s) => <a key={s.id} href={`#${s.id}`} className="footer__link">{s.label}</a>)}</nav>
      <a href="#home" className="footer__top" aria-label="Back to top">Back to top <span aria-hidden="true">↑</span></a>
    </div>
    <p className="footer__copy">© {year} Rahul Raja. All rights reserved.</p>
  </footer>
}