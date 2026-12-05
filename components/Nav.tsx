'use client'

import { useState } from 'react'
import Link from 'next/link'
import { siteConfig } from '@/content/siteConfig'

const navLinks = [
  { label: 'Systems', href: '/#projects' },
  { label: 'Security', href: '/#security' },
  { label: 'Writing', href: '/#writing' },
  { label: 'Stack', href: '/#about' },
  { label: 'Contact', href: '/#connect' },
]

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="no-print sticky top-0 z-50 bg-canvas/90 backdrop-blur-md border-b border-rule">
      <div className="spec-container">
        <nav className="flex items-center justify-between h-16" aria-label="Main navigation">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-ink-primary no-underline hover:text-copper transition-colors"
          >
            <img
              src="/avatar.jpg"
              alt="Iamdevair"
              width={28}
              height={28}
              className="w-7 h-7 rounded-full object-cover border border-copper/70 shrink-0"
            />
            <span className="font-semibold tracking-tight text-sm">{siteConfig.handle}</span>
          </Link>

          <ul className="hidden md:flex items-center gap-7 list-none">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-ink-secondary hover:text-ink-primary transition-colors no-underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-3">
            <Link href="/cv" className="btn-outline !py-1.5 !px-3.5 !text-xs font-mono">
              CV / Resume
            </Link>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-copper !py-1.5 !px-3.5 !text-xs"
            >
              GitHub
            </a>
          </div>

          <button
            type="button"
            className="md:hidden text-ink-primary p-2"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              {menuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
              ) : (
                <>
                  <line x1="3" y1="7" x2="21" y2="7" strokeLinecap="round" />
                  <line x1="3" y1="12" x2="21" y2="12" strokeLinecap="round" />
                  <line x1="3" y1="17" x2="21" y2="17" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>
        </nav>

        {menuOpen && (
          <div className="md:hidden py-4 border-t border-ruleSubtle">
            <ul className="list-none flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="block py-1 text-sm text-ink-secondary hover:text-ink-primary no-underline"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2 flex gap-3">
                <Link
                  href="/cv"
                  className="btn-outline !py-1.5 !px-3 !text-xs font-mono"
                  onClick={() => setMenuOpen(false)}
                >
                  CV / Resume
                </Link>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-copper !py-1.5 !px-3 !text-xs"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  )
}
