import React, { useState, useEffect } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { NavItem, SectionId } from '../types';
import ResumeChooser from './ResumeChooser';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'content', label: 'Stories' },
  { id: 'projects', label: 'Projects' },
  { id: 'connect', label: 'Connect' },
];

const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (id: SectionId) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className={`portfolio-header${scrolled ? ' portfolio-header--scrolled' : ''}`}>
      <div className="portfolio-navbar">
        <a href="#home" onClick={(event) => { event.preventDefault(); handleNavigate('home'); }} className="portfolio-logo" aria-label="Raj portfolio home">
          <svg viewBox="0 0 46 46" aria-hidden="true">
            <path d="M11 8h19c6.5 0 11 4.2 11 10.2 0 4.9-3 8.5-7.7 9.8L42 38h-9.8L21.5 25.4h8.1c2.7 0 4.4-1.6 4.4-4.2 0-2.5-1.8-4.1-4.5-4.1H11V8Z" fill="#315ef8" />
            <path d="M10 20h8v18h-8z" fill="#ff5a2a" />
            <path d="m18 28 9.2 10H18V28Z" fill="#ef4016" />
          </svg>
          <span>Raj</span>
        </a>

        <nav className="portfolio-nav" aria-label="Primary navigation">
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button className={activeSection === item.id ? 'is-active' : ''} type="button" onClick={() => handleNavigate(item.id)}>
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="portfolio-navbar__actions">
          <button
            className="resume-button"
            type="button"
            onClick={() => { setMenuOpen(false); setResumeOpen(true); }}
            aria-haspopup="dialog"
            aria-expanded={resumeOpen}
            aria-label="Choose a resume to download"
          >
            <Download aria-hidden="true" />
            <span>Download Resume</span>
          </button>
          <button className="menu-button" type="button" onClick={() => setMenuOpen((isOpen) => !isOpen)} aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}>
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav id="mobile-navigation" className={`mobile-navigation${menuOpen ? ' is-open' : ''}`} aria-label="Mobile navigation" aria-hidden={!menuOpen}>
        {NAV_ITEMS.map((item) => (
          <button key={item.id} className={activeSection === item.id ? 'is-active' : ''} type="button" onClick={() => handleNavigate(item.id)}>
            {item.label}
          </button>
        ))}
      </nav>
      {resumeOpen && <ResumeChooser onClose={() => setResumeOpen(false)} />}
    </header>
  );
};

export default Navbar;
