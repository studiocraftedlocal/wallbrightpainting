import { useState } from 'react'
import { businessInfo, navigation } from '../config/business'
import Button from './ui/Button'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Primary navigation">
        <a className="wordmark" href="#top" onClick={closeMenu}>
          {businessInfo.name}
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls="site-menu"
          aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
          onClick={() => setIsOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`nav-menu ${isOpen ? 'is-open' : ''}`} id="site-menu">
          {navigation.links.map((link) => (
            <a href={link.href} key={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <Button href={navigation.cta.href} className="nav-cta" onClick={closeMenu}>
            {navigation.cta.label}
          </Button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
