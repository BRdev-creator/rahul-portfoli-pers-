const email = 'brdevteam25@gmail.com'

export default function Contact() {
  return (
    <section id="contact" className="contact section-space">
      <div className="contact__light" aria-hidden="true" />

      <div className="shell contact__inner">
        <p className="eyebrow" data-reveal>
          A new idea can start here
        </p>

        <h2 data-reveal>
          Have an idea?
          <br />
          <em>Let’s build something.</em>
        </h2>

        <p className="contact__introduction" data-reveal>
          For creative collaborations, web projects or conversations about
          interactive technology, email is the best place to begin.
        </p>

        <a
          className="contact__email"
          href={`mailto:${email}?subject=Project%20conversation%20with%20Rahul`}
          data-reveal
        >
          <span>{email}</span>
          <i aria-hidden="true">↗</i>
        </a>

        <div className="contact__links" data-reveal>
          <span>Social profiles will be added when real URLs are available.</span>

          <a
            href={`mailto:${email}?subject=Hello%20Rahul`}
            aria-label="Send Rahul an email"
          >
            Email
          </a>
        </div>
      </div>
    </section>
  )
}
