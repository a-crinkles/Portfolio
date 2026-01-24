export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="section-header">
          <div className="section-number">01</div>
          <h2 className="section-title">ABOUT</h2>
          <div className="section-line"></div>
        </div>
        
        <div className="about-content">
          <div className="about-left">
            <div className="abstract-icon">
              <svg viewBox="0 0 100 100">
                <polygon points="50,10 90,90 10,90" fill="none" stroke="black" strokeWidth="2"/>
                <circle cx="50" cy="50" r="20" fill="none" stroke="black" strokeWidth="1"/>
              </svg>
            </div>
            <div className="connect-element">
              <div className="connect-dot"></div>
              <div className="connect-line"></div>
              <div className="connect-text">Learn More</div>
            </div>
          </div>

          <div className="about-main">
            <p className="about-text">
              I'm a passionate IT professional with expertise in full-stack development,
              cloud architecture, and emerging technologies. With years of experience
              building scalable solutions, I thrive on solving complex problems.
            </p>
            <p className="about-text">
              My journey in tech started with a curiosity about how things work,
              which evolved into a career focused on creating innovative solutions
              that make a difference.
            </p>
            <div className="stats-grid">
              <div className="stat">
                <div className="stat-number">4</div>
                <div className="stat-label">Projects</div>
              </div>
              <div className="stat">
                <div className="stat-number">4</div>
                <div className="stat-label">Years</div>
              </div>
              <div className="stat">
                <div className="stat-number">July 2026</div>
                <div className="stat-label">Expected Graduation</div>
              </div>
            </div>
          </div>

          <div className="about-right">
            <div className="vertical-year">2026</div>
          </div>
        </div>
      </div>
    </section>
  )
}
