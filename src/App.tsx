import { useEffect, useState } from 'react'
import './App.css'

interface Skill {
  name: string
  icon: string
}

interface Project {
  title: string
  description: string
  role: string
  technologies: string[]
  video?: string
  github?: string
  demo?: string
}

interface Experience {
  title: string
  company: string
  period: string
  description: string[]
}

function App() {
  const [activeSection, setActiveSection] = useState('home')

  const skills: Skill[] = [
    { name: 'HTML', icon: '<HTML>' },
    { name: 'CSS', icon: '{CSS}' },
    { name: 'JavaScript', icon: 'JS' },
    { name: 'React.js', icon: '⚛️' },
    { name: 'Next.js', icon: '▲' },
    { name: 'Tailwind CSS', icon: 'TW' },
    { name: 'Figma', icon: 'FG' },
    { name: 'Canva', icon: 'CV' },
    { name: 'Java', icon: '☕' },
    { name: 'MongoDB', icon: 'MDB' },
    { name: 'Git & GitHub', icon: 'Git' },
    { name: 'Responsive UI Design', icon: 'UI' },
  ]

  const projects: Project[] = [
    {
      title: 'Auction Management',
      role: 'Front-End Developer | Academic Project',
      description: 'Developed the front-end of a web-based system for tracking and managing auction items. Contributed to front-end development using React with a modular, component-based structure. Assisted in data handling and UI logic to support auction tracking and management features.',
      technologies: ['React', 'Next.js', 'Tailwind'],
      video: '/(53) SPY×FAMILY - Episode 50 [English Sub] - YouTube - Google Chrome 2026-01-11 01-02-54.mp4',
      github: '#',
      demo: '#'
    },
    {
      title: 'Ads2Go Project',
      role: 'UI Designer & Front-End Developer | Academic Project',
      description: 'Designed and developed responsive User and Admin web dashboards and a Driver mobile application, ensuring consistent UI/UX, intuitive navigation, and accessible design across platforms. Prioritized user experience, accessibility, and ease of use for different roles. Assisted in backend integration to support application functionality and data flow across the system.',
      technologies: ['React', 'Next.js', 'Tailwind'],
      video: '/(53) SPY×FAMILY - Episode 50 [English Sub] - YouTube - Google Chrome 2026-01-11 01-02-54.mp4',
      github: '#',
      demo: '#'
    }
  ]

  const experiences: Experience[] = [
    {
      title: 'Senior Full Stack Developer',
      company: 'Tech Innovations Inc.',
      period: '2022 - Present',
      description: [
        'Led development of scalable web applications serving 100K+ users',
        'Architected cloud infrastructure reducing costs by 40%',
        'Mentored team of 5 junior developers'
      ]
    },
    {
      title: 'Software Developer',
      company: 'Digital Solutions',
      period: '2018 - 2020',
      description: [
        'Developed responsive web applications using React and Node.js',
        'Optimized database queries improving performance by 50%',
        'Collaborated in agile development environment'
      ]
    }
  ]

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'experience', 'contact']
      const scrollPosition = window.scrollY + 200

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-buttons">
            <button onClick={() => scrollToSection('projects')} className={activeSection === 'projects' ? 'active' : ''}>
              PROJECTS
            </button>
            <button onClick={() => scrollToSection('about')} className={activeSection === 'about' ? 'active' : ''}>
              ABOUT
            </button>
            <button onClick={() => scrollToSection('contact')} className={activeSection === 'contact' ? 'active' : ''}>
              CONTACT
            </button>
          </div>
          
          <div className="nav-center">
            <div className="abstract-logo">
              <svg viewBox="0 0 100 100" className="logo-svg">
                <circle cx="50" cy="50" r="45" fill="none" stroke="black" strokeWidth="2"/>
                <path d="M 25 50 Q 50 30, 75 50" fill="none" stroke="black" strokeWidth="2"/>
                <path d="M 25 50 Q 50 70, 75 50" fill="none" stroke="black" strokeWidth="2"/>
              </svg>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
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
                  <div className="code-line indent">passion: "Innovation"</div>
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

      {/* About Section */}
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
                  <div className="stat-number">50+</div>
                  <div className="stat-label">Projects</div>
                </div>
                <div className="stat">
                  <div className="stat-number">5+</div>
                  <div className="stat-label">Years</div>
                </div>
                <div className="stat">
                  <div className="stat-number">100K+</div>
                  <div className="stat-label">Users</div>
                </div>
              </div>
            </div>

            <div className="about-right">
              <div className="vertical-year">2019</div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section projects">
        <div className="container">
          <div className="section-header">
            <div className="section-number">02</div>
            <h2 className="section-title">PROJECTS</h2>
            <div className="section-line"></div>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <div key={index} className="project-card">
                <div className="project-header">
                  <div className="project-icon-wrapper">
                    <div className="project-icon"></div>
                  </div>
                  <div className="project-links">
                    {project.github && (
                      <a href={project.github} className="project-link" target="_blank" rel="noopener noreferrer">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                      </a>
                    )}
                    {project.demo && (
                      <a href={project.demo} className="project-link" target="_blank" rel="noopener noreferrer">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                          <polyline points="15 3 21 3 21 9"></polyline>
                          <line x1="10" y1="14" x2="21" y2="3"></line>
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <div className="project-role">{project.role}</div>
                <p className="project-description">{project.description}</p>
                {project.video && (
                  <div className="project-video">
                    <video controls>
                      <source src={project.video} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                )}
                <div className="project-tech">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section skills">
        <div className="container">
          <div className="section-header">
            <div className="section-number">03</div>
            <h2 className="section-title">SKILLS</h2>
            <div className="section-line"></div>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div key={index} className="skill-item">
                <div className="skill-icon">{skill.icon}</div>
                <div className="skill-name">{skill.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section experience">
        <div className="container">
          <div className="section-header">
            <div className="section-number">04</div>
            <h2 className="section-title">EXPERIENCE</h2>
            <div className="section-line"></div>
          </div>

          <div className="experience-timeline">
            {experiences.map((exp, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <div className="timeline-period">{exp.period}</div>
                  <h3 className="timeline-title">{exp.title}</h3>
                  <div className="timeline-company">{exp.company}</div>
                  <ul className="timeline-list">
                    {exp.description.map((desc, descIndex) => (
                      <li key={descIndex}>{desc}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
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

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>Arabella Xyrille D. Lopez. BSIT 4 | 2026</p>
        </div>
      </footer>
      </div>
  )
}

export default App
