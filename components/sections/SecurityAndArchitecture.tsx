import { securityResearch, thinkingEntries } from '@/content/thinking'

export default function SecurityAndArchitecture() {
  return (
    <section id="security" className="spec-section">
      <div className="spec-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left 4 cols */}
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-semibold tracking-tight text-ink-primary mb-3">
              Security Research &amp; Architecture
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Smart contracts hold adversarial value. Every system design starts with explicit trust
              boundaries, storage layout discipline, and invariant testing.
            </p>
          </div>

          {/* Right 8 cols */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {/* Bug bounty ledger card */}
            <div className="spec-panel p-6 border-l-2 border-l-jade">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <h3 className="text-base font-semibold text-ink-primary">
                  {securityResearch.program}
                </h3>
                <span className="font-mono text-xs text-jade">{securityResearch.period}</span>
              </div>
              <p className="text-sm text-ink-secondary leading-relaxed mb-4">
                {securityResearch.summary}
              </p>
              <ul className="space-y-2.5 list-none">
                {securityResearch.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-primary leading-relaxed">
                    <span className="font-mono text-copper text-xs mt-1 shrink-0">+</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Architecture diagrams & teardowns — every single card links to a real artifact */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {thinkingEntries.map((entry) => (
                <a
                  key={entry.title}
                  href={entry.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="spec-panel p-5 flex flex-col justify-between no-underline group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-xs text-copper">{entry.category}</span>
                      <span className="font-mono text-xs text-ink-muted">{entry.date}</span>
                    </div>
                    <h3 className="text-base font-semibold text-ink-primary group-hover:text-copper transition-colors mb-2">
                      {entry.title}
                    </h3>
                    <p className="text-sm text-ink-secondary leading-relaxed mb-4">
                      {entry.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-ruleSubtle flex items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {entry.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[11px] text-ink-muted"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono text-xs text-ink-primary group-hover:text-copper">
                      {entry.linkLabel}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
