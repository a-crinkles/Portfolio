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
            <img src="/logo1.png" alt="Logo" className="logo-svg" width={300} height={300} />
          </div>
        </div>
      </div>
    </nav>
  )
}
