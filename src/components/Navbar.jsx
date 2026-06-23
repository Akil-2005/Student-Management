import React, { useState, useEffect } from 'react';
import { GraduationCap, Menu, X } from 'lucide-react';
import './Navbar.css';

export default function Navbar({ onOpenDemo }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // height of the sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <a href="#" className="navbar-logo" onClick={(e) => handleNavClick(e, 'hero')}>
          <GraduationCap className="logo-icon" size={32} />
          <span className="logo-text">AURCM</span>
        </a>

        {/* Desktop Menu */}
        <div className="navbar-links">
          <a href="#about" onClick={(e) => handleNavClick(e, 'about')} className="nav-link">About</a>
          <a href="#features" onClick={(e) => handleNavClick(e, 'features')} className="nav-link">Features</a>
          <a href="#why-us" onClick={(e) => handleNavClick(e, 'why-us')} className="nav-link">Why Choose Us</a>
          <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className="nav-link">Contact</a>
        </div>

        <div className="navbar-actions">
          <button className="btn btn-secondary nav-btn-demo" onClick={onOpenDemo}>
            Request Demo
          </button>
          <button className="btn btn-primary nav-btn-cta" onClick={onOpenDemo}>
            Get Started
          </button>
        </div>

        {/* Mobile Menu Icon */}
        <button className="mobile-menu-toggle" onClick={toggleMobileMenu} aria-label="Toggle menu">
          {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      <div className={`mobile-navbar-links ${isMobileMenuOpen ? 'open' : ''}`}>
        <a href="#about" onClick={(e) => handleNavClick(e, 'about')} className="mobile-nav-link">About</a>
        <a href="#features" onClick={(e) => handleNavClick(e, 'features')} className="mobile-nav-link">Features</a>
        <a href="#why-us" onClick={(e) => handleNavClick(e, 'why-us')} className="mobile-nav-link">Why Choose Us</a>
        <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className="mobile-nav-link">Contact</a>
        <div className="mobile-navbar-actions">
          <button className="btn btn-secondary w-full" onClick={() => { setIsMobileMenuOpen(false); onOpenDemo(); }}>
            Request Demo
          </button>
          <button className="btn btn-primary w-full" onClick={() => { setIsMobileMenuOpen(false); onOpenDemo(); }}>
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
}
