export default function Footer({ items }) {
  return (
    <footer className="footer">
      <div className="shell footer__grid">
        <div>
          <a className="footer__brand" href="#home">
            Rahul Raja
          </a>

          <p>
            Creative developer and Mechanical Engineering student exploring
            software, games and interactive design.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <p>Index</p>

          {items.map((item) => (
            <a href={`#${item.id}`} key={item.id}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="footer__closing">
          <p>Currently based in Tamil Nadu, India.</p>

          <a href="#home">
            Back to top
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>

      <div className="shell footer__bottom">
        <span>© {new Date().getFullYear()} Rahul Raja</span>
        <span>Designed around ideas, systems and interaction.</span>
      </div>
    </footer>
  )
}
