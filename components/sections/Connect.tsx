import Link from 'next/link'
import { siteConfig } from '@/content/siteConfig'

const channels = [
  {
    platform: 'GitHub',
    handle: 'github.com/Iamdevair',
    href: siteConfig.links.github,
    detail: 'Smart contracts, MCP servers, and security tooling',
  },
  {
    platform: 'X (Twitter)',
    handle: '@Iamdevair',
    href: siteConfig.links.twitter,
    detail: 'Base DeFi reviews, Uniswap v4 notes, building in public',
  },
  {
    platform: 'Medium',
    handle: '@iamdevair',
    href: siteConfig.links.medium,
    detail: '26 technical articles on DeFi math, EVM opcodes, and AI agents',
  },
  {
    platform: 'Dune Analytics',
    handle: 'dune.com/devair_md',
    href: siteConfig.links.dune,
    detail: 'On-chain SQL analytics and protocol research dashboards',
  },
  {
    platform: 'Telegram',
    handle: '@OxDevair',
    href: siteConfig.links.telegram,
    detail: 'Direct message for quick engineering or audit discussions',
  },
  {
    platform: 'Email',
    handle: 'okechiemmanuel23@gmail.com',
    href: siteConfig.links.email,
    detail: 'Roles, protocol collaborations, and commissioned teardowns',
  },
]

export default function Connect() {
  return (
    <section id="connect" className="spec-section pb-16">
      <div className="spec-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-semibold tracking-tight text-ink-primary mb-3">
              Work Together
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed mb-6">
              Available for remote Smart Contract / DeFi engineering roles, agentic payment
              integrations (x402, ERC-8004, MCP), security reviews, and deep technical teardowns.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={siteConfig.links.email} className="btn-copper !text-xs">
                Email Emmanuel
              </a>
              <Link href="/cv" className="btn-outline !text-xs font-mono">
                Open Printable CV
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {channels.map((c) => (
              <a
                key={c.platform}
                href={c.href}
                target={c.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={c.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className="spec-panel p-4 no-underline group"
              >
                <div className="flex items-baseline justify-between gap-2 mb-1">
                  <span className="text-sm font-semibold text-ink-primary group-hover:text-copper transition-colors">
                    {c.platform}
                  </span>
                  <span className="font-mono text-xs text-copper truncate">{c.handle}</span>
                </div>
                <p className="text-xs text-ink-secondary leading-relaxed">{c.detail}</p>
              </a>
            ))}
          </div>
        </div>

        <footer className="pt-8 border-t border-ruleSubtle flex flex-wrap items-center justify-between gap-4 text-xs text-ink-muted font-mono">
          <span>Emmanuel Okechi (Devair) · @{siteConfig.handle}</span>
          <span>Solidity · Foundry · Uniswap v4 · x402 · MCP</span>
        </footer>
      </div>
    </section>
  )
}
