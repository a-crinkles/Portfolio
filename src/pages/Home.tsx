interface HomeProps {
  scrollToSection: (sectionId: string) => void
}

export default function Home({ scrollToSection }: HomeProps) {
  return (
    <section id="home" className="hero">
      <div className="hero-grid"></div>
      
      <div className="hero-content">
        <div className="hero-left">
          <div className="shop-section">
            <div className="thumb-image"></div>
            <div className="vertical-text">PORTFOLIO</div>
            <div className="big-circle">
              <svg viewBox="0 0 100 100" className="arrow-circle">
                <circle cx="50" cy="50" r="40" fill="black"/>
                <path d="M 35 35 L 65 50 L 35 65" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="small-circles">
              <div className="small-circle black"></div>
              <div className="small-circle gray"></div>
              <div className="small-circle light"></div>
            </div>
          </div>

          {/* Connecting Line to Text */}
          <div className="connect-element left-connect">
            <div className="connect-dot"></div>
            <div className="connect-line"></div>
            <div className="connect-text">View Projects Now</div>
          </div>
        </div>

        <div className="hero-center">
          <div className="main-visual">
            <div className="floating-card">
              <div className="code-block">
                <div className="code-line">&lt;developer&gt;</div>
                <div className="code-line indent">name: "Arabella Xyrille D. Lopez"</div>
                <div className="code-line indent">role: "Full Stack Dev"</div>
                <div className="code-line indent">school: "Centro Escolar University"</div>
                <div className="code-line">&lt;/developer&gt;</div>
              </div>
            </div>
          </div>
          
          <div className="view-icons">
            <div className="view-icon up">↗</div>
            <div className="view-icon down">↙</div>
          </div>
        </div>

        <div className="hero-right">
          <div className="connect-element right-connect">
            <div className="connect-dot"></div>
            <div className="connect-line"></div>
            <div className="connect-text">MY ROLES</div>
          </div>
          
          <div className="size-selector">
            <div className="size-item">FRONTEND</div>
            <div className="size-item active">FULL STACK</div>
            <div className="size-item">BACKEND</div>
            <div className="size-item">INTEGRATION</div>
          </div>

          <div className="year-indicator">2026</div>
        </div>
      </div>

      {/* Bottom Hero Section */}
      <div className="hero-bottom">
        <div className="hero-bottom-left">
          <div className="barcode">
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
          </div>
          <h1 className="hero-title">Your Ultimate Solution For Digital Excellence</h1>
          <p className="hero-description">
            When innovation meets expertise___there's no room for compromise on quality and performance.////
          </p>
          <button className="cta-button" onClick={() => scrollToSection('projects')}>
            View Projects <span className="arrow">///</span>
          </button>
        </div>

        <div className="hero-bottom-right">
          <div className="feature-strip">
            <div className="chevron-left">&lt;&lt;&lt;</div>
            <div className="features">
              <div className="feature-item">Cutting-Edge Technology,</div>
              <div className="feature-item">Uncompromising Quality</div>
            </div>
            <div className="chevron-right">&gt;&gt;&gt;</div>
          </div>
          
          <div className="bottom-logo">AL</div>
          
          <div className="nav-bar">
            <span>&gt;&gt;</span>
            <div className="nav-dots">
              <span className="dot active"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
            <span>&lt;&lt;</span>
          </div>

          <div className="gallery-thumb">
            <div className="heart-icon">♡</div>
            <div className="play-icon">▶</div>
          </div>
        </div>
      </div>
    </section>
  )
}
