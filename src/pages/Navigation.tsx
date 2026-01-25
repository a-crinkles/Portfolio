import { useState } from 'react'

interface NavigationProps {
  activeSection: string
  scrollToSection: (sectionId: string) => void
}

export default function Navigation({ activeSection, scrollToSection }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleNavClick = (sectionId: string) => {
    scrollToSection(sectionId)
    setIsMenuOpen(false)
  }

  return (
    <nav className="navbar">
      <div className="nav-container">
        <button 
          className="mobile-menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className={isMenuOpen ? 'hamburger open' : 'hamburger'}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>

        <div className={`nav-buttons ${isMenuOpen ? 'open' : ''}`}>
          <button onClick={() => handleNavClick('projects')} className={activeSection === 'projects' ? 'active' : ''}>
            PROJECTS
          </button>
          <button onClick={() => handleNavClick('about')} className={activeSection === 'about' ? 'active' : ''}>
            ABOUT
          </button>
          <button onClick={() => handleNavClick('contact')} className={activeSection === 'contact' ? 'active' : ''}>
            CONTACT
          </button>
        </div>
        
        <div className="nav-center">
          <div className="abstract-logo">
            <img src="/logo1.png" alt="Logo" className="logo-svg" />
          </div>
        </div>
      </div>
    </nav>
  )
}
