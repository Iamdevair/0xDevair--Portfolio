import { fetchPinnedRepos, formatUpdatedAt, type PinnedRepo } from '@/lib/github'
import { siteConfig } from '@/content/siteConfig'

function SystemRow({ repo }: { repo: PinnedRepo }) {
  return (
    <a
      href={repo.url}
      target="_blank"
      rel="noopener noreferrer"
      className="spec-panel p-6 flex flex-col justify-between no-underline group"
    >
      <div>
        <div className="flex items-start justify-between gap-4 mb-2">
          <div>
            <p className="font-mono text-xs text-ink-muted mb-1">{repo.category}</p>
            <h3 className="text-lg font-semibold text-ink-primary group-hover:text-copper transition-colors">
              {repo.displayTitle}
            </h3>
          </div>

          {repo.highlight && (
            <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-copper-soft text-copper border border-copper-border shrink-0">
              {repo.highlight}
            </span>
          )}
        </div>

        <p className="text-sm text-ink-secondary leading-relaxed mt-3 mb-5 max-w-[65ch]">
          {repo.description}
        </p>
      </div>

      <div className="pt-4 border-t border-ruleSubtle flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-primary mr-2">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: repo.primaryLanguage.color }}
              aria-hidden="true"
            />
            {repo.primaryLanguage.name}
          </span>

          {repo.topics.map((topic) => (
            <span
              key={topic}
              className="font-mono text-[11px] px-2 py-0.5 rounded bg-canvas text-ink-secondary border border-rule"
            >
              {topic}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 font-mono text-xs text-ink-muted">
          {repo.stargazerCount > 0 && (
            <span className="text-ink-secondary">{repo.stargazerCount} ★</span>
          )}
          <span>{formatUpdatedAt(repo.updatedAt)}</span>
        </div>
      </div>
    </a>
  )
}

export default async function Projects() {
  const repos = await fetchPinnedRepos()
  const featured = repos.filter((r) => r.featured)
  const core = repos.filter((r) => !r.featured)

  return (
    <section id="projects" className="spec-section">
      <div className="spec-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left 4 cols — Section specification header */}
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-semibold tracking-tight text-ink-primary mb-3">
              Shipped Systems &amp; Tooling
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed mb-6">
              Selected protocols, AI-agent execution infrastructure, and open-source Foundry security
              tools synced with{' '}
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-copper hover:underline"
              >
                github.com/{siteConfig.handle}
              </a>
              .
            </p>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline !text-xs font-mono"
            >
              Browse all public repos
            </a>
          </div>

          {/* Right 8 cols — Featured full-width specs + 2-col grid */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            {featured.map((repo) => (
              <SystemRow key={repo.name} repo={repo} />
            ))}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              {core.map((repo) => (
                <SystemRow key={repo.name} repo={repo} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
