import { siteConfig } from '@/content/siteConfig'

export default function About() {
  return (
    <section id="about" className="spec-section">
      <div className="spec-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left 4 cols — Engineering approach */}
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-semibold tracking-tight text-ink-primary mb-3">
              Engineering Stack &amp; Background
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed mb-4">
              {siteConfig.about.primary}
            </p>
            <p className="text-sm text-ink-secondary leading-relaxed">
              {siteConfig.about.secondary}
            </p>
          </div>

          {/* Right 8 cols — 4-layer structured stack + Education/Incubators */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {siteConfig.stack.map((group) => (
                <div key={group.layer} className="spec-panel p-5">
                  <h3 className="text-sm font-semibold text-ink-primary mb-3 pb-2 border-b border-ruleSubtle">
                    {group.layer}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="font-mono text-xs px-2.5 py-1 rounded bg-canvas text-ink-secondary border border-rule"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="spec-panel p-6">
              <h3 className="text-sm font-semibold text-ink-primary mb-4">
                Incubators, Fellowships &amp; Education
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-medium text-ink-primary">Uniswap Hook Incubator (Cohort 11)</p>
                  <p className="text-xs text-ink-secondary">Atrium Academy · Oct – Dec 2026</p>
                </div>
                <div>
                  <p className="font-medium text-ink-primary">Web3Bridge (Cohort XIV)</p>
                  <p className="text-xs text-ink-secondary">Smart Contract Alumnus · Lagos, May 2026</p>
                </div>
                <div>
                  <p className="font-medium text-ink-primary">University of the People</p>
                  <p className="text-xs text-ink-secondary">Degree-Seeking Student · Admitted May 2026</p>
                </div>
                <div>
                  <p className="font-medium text-ink-primary">Dev3pack Solana Rust &amp; Encode Remix AI</p>
                  <p className="text-xs text-ink-secondary">Bootcamp Participant &amp; Certified · 2026</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
