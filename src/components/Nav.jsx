import React, { useState } from 'react'
import Logo from './Logo'

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)
  const closeMenu = () => setIsOpen(false)

  return (
    <nav className="nav">
      <a className="nav-brand" href="#" onClick={closeMenu}>
        <Logo />
        <span className="brand-name">ANNAMALAI VENUGOPAL</span>
      </a>
      
      <button className="nav-toggle" onClick={toggleMenu} aria-label="Toggle menu">
        <span className={`hamburger ${isOpen ? 'open' : ''}`}></span>
      </button>

      <div className={`nav-links ${isOpen ? 'open' : ''}`}>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#experience" onClick={closeMenu}>Experience</a>
        <a href="#skills" onClick={closeMenu}>Skills</a>
        <a href="#education" onClick={closeMenu}>Education</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
      </div>
    </nav>
  )
}
