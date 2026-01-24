interface NavigationProps {
  activeSection: string
  scrollToSection: (sectionId: string) => void
}

export default function Navigation({ activeSection, scrollToSection }: NavigationProps) {
  return (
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
  )
}
