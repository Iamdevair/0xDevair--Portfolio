import Link from 'next/link'
import { siteConfig } from '@/content/siteConfig'
import { proofItems } from '@/content/proof'

export default function Hero() {
  return (
    <section id="hero" className="relative pt-14 pb-20 md:pt-22 md:pb-28 overflow-hidden">
      <div className="hero-grid-bg absolute inset-0 pointer-events-none" aria-hidden="true" />

      <div className="spec-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left 7 columns — Direct engineering statement + brand identity */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-4 mb-7">
              <img
                src="/avatar.jpg"
                alt="Emmanuel Okechi (Iamdevair)"
                width={56}
                height={56}
                className="w-14 h-14 rounded-full object-cover border-2 border-copper shadow-sm shrink-0"
              />
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-base font-semibold text-ink-primary">
                    {siteConfig.name}
                  </span>
                  <span className="font-mono text-xs text-copper">@{siteConfig.handle}</span>
                </div>
                <div className="inline-flex items-center gap-2 mt-1">
                  <span className="w-2 h-2 rounded-full bg-jade" aria-hidden="true" />
                  <span className="font-mono text-xs text-ink-secondary">
                    Open to remote Smart Contract, DeFi &amp; Agentic Infra roles
                  </span>
                </div>
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold tracking-tight text-ink-primary leading-[1.14] mb-6 max-w-[22ch]">
              Smart contract protocols and deterministic infrastructure for autonomous finance.
            </h1>

            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-[60ch] mb-8">
              {siteConfig.thesis}
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <a href="#projects" className="btn-copper">
                Inspect Shipped Systems
              </a>
              <Link href="/cv" className="btn-outline">
                Read Full CV
              </Link>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline font-mono text-xs"
              >
                github.com/{siteConfig.handle}
              </a>
            </div>
          </div>

          {/* Right 5 columns — Verified Engineering Ledger */}
          <aside
            aria-label="Verified credentials and engineering record"
            className="lg:col-span-5 spec-panel overflow-hidden"
          >
            <div className="px-5 py-3.5 border-b border-rule flex items-center justify-between bg-canvas/50">
              <span className="font-mono text-xs text-ink-secondary">
                engineering_record.toml
              </span>
              <span className="font-mono text-[11px] text-jade">verified · 2026</span>
            </div>

            <div className="divide-y divide-ruleSubtle">
              {proofItems.map((item) => {
                const inner = (
                  <div className="px-5 py-4 transition-colors hover:bg-surfaceHover/60">
                    <div className="flex items-baseline justify-between gap-3 mb-1">
                      <span className="text-sm font-semibold text-ink-primary">
                        {item.title}
                      </span>
                      <span className="font-mono text-xs text-copper shrink-0">
                        {item.metric}
                      </span>
                    </div>
                    <p className="text-xs text-ink-secondary leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                )

                return item.href ? (
                  <a
                    key={item.title}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block no-underline"
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={item.title}>{inner}</div>
                )
              })}
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
