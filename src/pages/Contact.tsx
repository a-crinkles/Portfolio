export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="section-header">
          <div className="section-number">05</div>
          <h2 className="section-title">CONTACT</h2>
          <div className="section-line"></div>
        </div>

        <div className="contact-content">
          <div className="contact-left">
            <p className="contact-text">
              I'm always open to discussing new projects, creative ideas,
              or opportunities to be part of your visions.
            </p>
            <div className="contact-links">
              <a href="mailto:xyrillelopez5@gmail.com" className="contact-link">
                xyrillelopez5@gmail.com
              </a>
              <a href="https://github.com/a-crinkles" className="contact-link" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </div>
          </div>

          <div className="contact-right">
            <form className="contact-form">
              <div className="form-group">
                <input type="text" placeholder="Name" className="form-input" />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Email" className="form-input" />
              </div>
              <div className="form-group">
                <textarea placeholder="Message" rows={5} className="form-input"></textarea>
              </div>
              <button type="submit" className="cta-button">
                Send Message <span className="arrow">///</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
