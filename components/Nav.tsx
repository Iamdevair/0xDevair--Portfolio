'use client'

import { useState, useEffect } from 'react'
import { siteConfig } from '@/content/siteConfig'

const navLinks = [
  { label: 'Build', href: '#projects' },
  { label: 'Write', href: '#writing' },
  { label: 'Think', href: '#thinking' },
  { label: 'Vision', href: '#vision' },
  { label: 'Connect', href: '#connect' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? 'rgba(10, 10, 10, 0.92)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border-subtle)' : '1px solid transparent',
      }}
    >
      <div className="container-inner">
        <nav
          className="flex items-center justify-between"
          style={{ height: '64px' }}
          aria-label="Main navigation"
        >
          {/* Logo */}
          <a
            href="#hero"
            className="mono-label hover:text-cherry-pink transition-colors"
            style={{ color: 'var(--text-primary)', textDecoration: 'none', fontSize: '0.8rem' }}
          >
            {siteConfig.handle}
            <span style={{ color: 'var(--cherry-pink)' }}>.</span>
            <span style={{ color: 'var(--text-secondary)' }}>xyz</span>
          </a>

          {/* Desktop links */}
          <ul
            className="hidden md:flex items-center gap-8 list-none"
            style={{ margin: 0, padding: 0 }}
          >
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="mono-label transition-colors duration-200"
                  style={{
                    textDecoration: 'none',
                    color: 'var(--text-secondary)',
                    fontSize: '0.72rem',
                  }}
                  onMouseEnter={(e) =>
                    ((e.target as HTMLElement).style.color = 'var(--cherry-pink)')
                  }
                  onMouseLeave={(e) =>
                    ((e.target as HTMLElement).style.color = 'var(--text-secondary)')
                  }
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* GitHub CTA */}
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex btn-ghost"
            style={{ padding: '0.4rem 1rem', fontSize: '0.75rem' }}
          >
            GitHub
          </a>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-primary)',
              padding: '0.5rem',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" strokeLinecap="round" />
                  <line x1="3" y1="12" x2="21" y2="12" strokeLinecap="round" />
                  <line x1="3" y1="18" x2="21" y2="18" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>
        </nav>

        {/* Mobile menu */}
        {menuOpen && (
          <div
            className="md:hidden pb-6"
            style={{ borderTop: '1px solid var(--border-subtle)' }}
          >
            <ul className="list-none flex flex-col gap-4 pt-4" style={{ margin: 0, padding: 0 }}>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="mono-label"
                    style={{
                      textDecoration: 'none',
                      color: 'var(--text-secondary)',
                      fontSize: '0.8rem',
                      display: 'block',
                    }}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono-label"
                  style={{ color: 'var(--cherry-pink)', textDecoration: 'none', fontSize: '0.8rem' }}
                >
                  GitHub ↗
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  )
}
