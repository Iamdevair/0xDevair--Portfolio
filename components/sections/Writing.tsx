import { formatPubDate, type MediumArticle } from '@/lib/medium'
import { siteConfig } from '@/content/siteConfig'

export function WritingClient({ articles }: { articles: MediumArticle[] }) {
  return (
    <section id="writing" className="spec-section">
      <div className="spec-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left 4 cols */}
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-semibold tracking-tight text-ink-primary mb-3">
              Technical Writing
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed mb-4">
              26 long-form articles on EVM internals, AMM mathematics, smart contract security, and
              autonomous agent architecture (including publication in{' '}
              <span className="text-ink-primary font-medium">Block Magnates</span>).
            </p>
            <p className="font-mono text-xs text-ink-muted mb-6">
              Live RSS feed from{' '}
              <a
                href={siteConfig.links.medium}
                target="_blank"
                rel="noopener noreferrer"
                className="text-copper hover:underline"
              >
                iamdevair.medium.com
              </a>
            </p>
            <a
              href={siteConfig.links.medium}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline !text-xs font-mono"
            >
              Read all 26 articles
            </a>
          </div>

          {/* Right 8 cols — Clean editorial index */}
          <div className="lg:col-span-8 spec-panel divide-y divide-ruleSubtle overflow-hidden">
            {articles.map((article) => (
              <a
                key={article.title + article.pubDate}
                href={article.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-5 sm:p-6 hover:bg-surfaceHover/60 transition-colors no-underline group"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {article.categories.slice(0, 3).map((cat) => (
                      <span
                        key={cat}
                        className="font-mono text-[11px] text-copper"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                  <span className="font-mono text-xs text-ink-muted">
                    {formatPubDate(article.pubDate)}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-ink-primary group-hover:text-copper transition-colors mb-2">
                  {article.title}
                </h3>

                {article.preview && (
                  <p className="text-sm text-ink-secondary leading-relaxed max-w-[68ch]">
                    {article.preview}
                  </p>
                )}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
