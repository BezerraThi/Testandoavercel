import { useState, useEffect } from 'react'
import './Navbar.css'

const navLinks = [
  { label: 'Soluções', href: '#features' },
  { label: 'Planos', href: '#plans' },
  { label: 'Integrações', href: '#integrations' },
  { label: 'Recursos', href: '#blog' },
  { label: 'Empresa', href: '#about' },
  { label: 'SIEG Tour Brasil', href: '#tour', highlight: true },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="/" className="navbar__logo">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <rect width="32" height="32" rx="8" fill="#1A56DB"/>
            <path d="M8 16C8 11.582 11.582 8 16 8s8 3.582 8 8-3.582 8-8 8" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"/>
            <circle cx="16" cy="16" r="3" fill="#fff"/>
          </svg>
          <span className="navbar__logo-text">SIEG</span>
        </a>

        <nav className={`navbar__nav ${menuOpen ? 'navbar__nav--open' : ''}`} aria-label="Menu principal">
          <ul className="navbar__links">
            {navLinks.map(link => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={`navbar__link ${link.highlight ? 'navbar__link--highlight' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="navbar__actions">
            <a href="#login" className="navbar__login">Entrar na plataforma</a>
            <a href="#demo" className="btn-primary navbar__cta">Agendar demonstração</a>
          </div>
        </nav>

        <button
          className="navbar__hamburger"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(v => !v)}
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}
