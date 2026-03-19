import FadeIn from '@/components/FadeIn'
import { siteConfig } from '@/content/siteConfig'

type SocialLink = {
  platform: string
  label: string
  href: string
  icon: React.ReactNode
  description: string
}

const socialLinks: SocialLink[] = [
  {
    platform: 'GitHub',
    label: 'thenameisdevair',
    href: siteConfig.links.github,
    description: 'All open-source work and project repositories',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    platform: 'X / Twitter',
    label: '@0xdevair',
    href: siteConfig.links.twitter,
    description: 'Technical threads, protocol thinking, building in public',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    platform: 'Telegram',
    label: '@OxDevair',
    href: siteConfig.links.telegram,
    description: 'Direct messages and community discussions',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    ),
  },
  {
    platform: 'Medium',
    label: '@0xdevair',
    href: siteConfig.links.medium,
    description: 'Technical writing, research, and long-form thinking',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
      </svg>
    ),
  },
  {
    platform: 'Dune Analytics',
    label: 'devair_md',
    href: siteConfig.links.dune,
    description: 'On-chain data analysis and research dashboards',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 4a6 6 0 110 12A6 6 0 0112 6zm0 2a4 4 0 100 8 4 4 0 000-8z" />
      </svg>
    ),
  },
  {
    platform: 'Email',
    label: 'okechiemmanuel23@gmail.com',
    href: siteConfig.links.email,
    description: 'Collaborations, opportunities, and direct contact',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
]

export default function Connect() {
  return (
    <section id="connect" className="section">
      <div className="container-inner">
        {/* Header */}
        <FadeIn>
          <div style={{ marginBottom: '3rem', maxWidth: '560px' }}>
            <span className="section-eyebrow">Connect</span>
            <h2 className="section-heading mb-3">Let&apos;s Build Something</h2>
            <p className="section-sub">
              Open to collaborations, protocols seeking contributors, and conversations about
              economic system design. Reach out on whichever channel makes sense.
            </p>
          </div>
        </FadeIn>

        {/* Links grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
            gap: '1rem',
            marginBottom: '4rem',
          }}
        >
          {socialLinks.map((link, i) => (
            <FadeIn key={link.platform} delay={i * 0.07}>
              <a
                href={link.href}
                target={link.href.startsWith('mailto') ? undefined : '_blank'}
                rel={link.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                className="card"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '1.25rem',
                  textDecoration: 'none',
                  cursor: 'pointer',
                }}
              >
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    background: 'var(--bg-tertiary)',
                    border: '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-secondary)',
                    flexShrink: 0,
                    transition: 'color 0.2s ease, border-color 0.2s ease',
                  }}
                >
                  {link.icon}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div
                    className="font-semibold"
                    style={{ fontSize: '0.85rem', color: 'var(--text-primary)', marginBottom: '0.2rem' }}
                  >
                    {link.platform}
                  </div>
                  <div
                    className="mono-label"
                    style={{
                      color: 'var(--cherry-pink)',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      maxWidth: '100%',
                    }}
                  >
                    {link.label}
                  </div>
                  <div
                    className="mono-label"
                    style={{ lineHeight: 1.5, marginTop: '0.25rem' }}
                  >
                    {link.description}
                  </div>
                </div>

                {/* External arrow */}
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  style={{ color: 'var(--text-tertiary)', flexShrink: 0, marginLeft: 'auto' }}
                  aria-hidden="true"
                >
                  <path d="M7 17L17 7M17 7H7M17 7v10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </FadeIn>
          ))}
        </div>

        {/* Footer tagline */}
        <FadeIn delay={0.4}>
          <div
            style={{
              textAlign: 'center',
              borderTop: '1px solid var(--border-subtle)',
              paddingTop: '3rem',
            }}
          >
            <p
              className="mono-label"
              style={{ marginBottom: '0.5rem' }}
            >
              {siteConfig.handle} · {siteConfig.primaryRole} · {siteConfig.secondaryRole}
            </p>
            <p className="mono-label" style={{ color: 'var(--text-tertiary)' }}>
              Building economic systems engineered to outlast time.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
