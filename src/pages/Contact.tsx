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
            <div className="abstract-icon">
              <svg viewBox="0 0 100 100">
                <rect x="20" y="20" width="60" height="60" fill="none" stroke="black" strokeWidth="2"/>
                <circle cx="50" cy="50" r="15" fill="none" stroke="black" strokeWidth="1"/>
              </svg>
            </div>
            <div className="connect-element">
              <div className="connect-dot"></div>
              <div className="connect-line"></div>
              <div className="connect-text">Get In Touch</div>
            </div>
          </div>

          <div className="contact-main">
            <p className="contact-text">
            I’m always open to discussing new projects, creative ideas, or opportunities to be 
            part of your vision. Whether you’re looking to build something from scratch, improve an 
            existing product, or collaborate on innovative solutions, I’d be happy to connect and 
            explore how we can work together to bring your ideas to life.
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
            <div className="vertical-year">2026</div>
          </div>
        </div>
      </div>
    </section>
  )
}
