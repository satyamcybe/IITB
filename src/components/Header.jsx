import { useState, useEffect } from 'react';
import { Search, XMark } from '../assets/svg/icons';
import './Header.css';

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`} role="banner">
      <div className="container header__inner">
        {/* Logo / Brand */}
        <a href="/" className="header__logo" aria-label="Vectra home">
          <span className="header__logo-mark">⬡</span>
          <span className="header__logo-text">Vectra</span>
        </a>

        {/* Desktop Nav */}
        <nav className="header__nav" aria-label="Primary navigation">
          <ul className="header__nav-list">
            {NAV_LINKS.map(link => (
              <li key={link.href}>
                <a href={link.href} className="header__nav-link">{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right side: search + CTA */}
        <div className="header__actions">
          <button className="header__search-btn" aria-label="Search">
            <Search size={18} />
          </button>
          <a href="#pricing" className="header__cta">Get Started</a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="header__hamburger"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={mobileMenuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile menu overlay */}
      <div className={`header__mobile-menu ${mobileMenuOpen ? 'header__mobile-menu--open' : ''}`} role="dialog" aria-modal="true">
        <div className="header__mobile-menu-header">
          <a href="/" className="header__logo" aria-label="Vectra home">
            <span className="header__logo-mark">⬡</span>
            <span className="header__logo-text">Vectra</span>
          </a>
          <button
            className="header__close-btn"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <XMark size={24} />
          </button>
        </div>
        <nav aria-label="Mobile navigation">
          <ul className="header__mobile-nav-list">
            {NAV_LINKS.map(link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="header__mobile-nav-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#pricing" className="header__mobile-cta" onClick={() => setMobileMenuOpen(false)}>
            Get Started
          </a>
        </nav>
      </div>

      {/* Backdrop */}
      {mobileMenuOpen && (
        <div
          className="header__backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </header>
  );
}

