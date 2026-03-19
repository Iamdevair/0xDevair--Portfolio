import FadeIn from '@/components/FadeIn'
import { fetchPinnedRepos, formatRepoName, formatUpdatedAt, type PinnedRepo } from '@/lib/github'
import { siteConfig } from '@/content/siteConfig'

// Language colour map — fallback if GitHub doesn't provide colour
const LANG_COLORS: Record<string, string> = {
  Solidity: '#aa6746',
  TypeScript: '#3178c6',
  JavaScript: '#f7df1e',
  Python: '#3572a5',
  Rust: '#dea584',
  Go: '#00add8',
  Cairo: '#c44',
  Vyper: '#1e4a6e',
}

function LanguageBadge({ lang, color }: { lang: string; color?: string | null }) {
  const resolvedColor = color || LANG_COLORS[lang] || 'var(--text-tertiary)'
  return (
    <span className="lang-badge">
      <span
        style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          background: resolvedColor,
          display: 'inline-block',
          flexShrink: 0,
        }}
      />
      {lang}
    </span>
  )
}

function HighlightBadge({ label }: { label: string }) {
  return (
    <span
      style={{
        display: 'inline-block',
        fontFamily: 'var(--font-jetbrains), monospace',
        fontSize: '0.6rem',
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        padding: '0.2rem 0.6rem',
        borderRadius: '4px',
        background: 'var(--cherry-dim)',
        color: 'var(--cherry-pink)',
        border: '1px solid var(--cherry-glow)',
        fontWeight: 600,
      }}
    >
      {label}
    </span>
  )
}

function RepoCard({ repo, index }: { repo: PinnedRepo; index: number }) {
  const displayDescription = repo.overrideDescription || repo.description || 'No description available.'
  const displayName = formatRepoName(repo.name)
  const updatedAt = formatUpdatedAt(repo.updatedAt)

  return (
    <FadeIn delay={index * 0.08}>
      <a
        href={repo.url}
        target="_blank"
        rel="noopener noreferrer"
        className="card"
        style={{
          display: 'flex',
          flexDirection: 'column',
          padding: '1.5rem',
          textDecoration: 'none',
          height: '100%',
          cursor: 'pointer',
        }}
      >
        {/* Header row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '1rem',
            marginBottom: '0.75rem',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {repo.highlight && <HighlightBadge label={repo.highlight} />}
            <span
              className="font-display font-bold"
              style={{
                fontSize: '1rem',
                color: 'var(--text-primary)',
                lineHeight: 1.3,
                fontFamily: 'var(--font-jetbrains), monospace',
              }}
            >
              {displayName}
            </span>
          </div>

          {/* Arrow icon */}
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            style={{ color: 'var(--text-tertiary)', flexShrink: 0, marginTop: '0.1rem' }}
            aria-hidden="true"
          >
            <path d="M7 17L17 7M17 7H7M17 7v10" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* Description */}
        <p
          style={{
            fontSize: '0.85rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.65,
            flexGrow: 1,
            marginBottom: '1.25rem',
          }}
        >
          {displayDescription}
        </p>

        {/* Topics */}
        {repo.topics.length > 0 && (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.35rem',
              marginBottom: '1rem',
            }}
          >
            {repo.topics.slice(0, 4).map((topic) => (
              <span key={topic} className="tag-pill">
                {topic}
              </span>
            ))}
          </div>
        )}

        {/* Footer row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '0.75rem',
            borderTop: '1px solid var(--border-subtle)',
            gap: '0.75rem',
            flexWrap: 'wrap',
          }}
        >
          {repo.primaryLanguage && (
            <LanguageBadge
              lang={repo.primaryLanguage.name}
              color={repo.primaryLanguage.color}
            />
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {repo.stargazerCount > 0 && (
              <span className="mono-label" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  style={{ color: 'var(--text-tertiary)' }}
                  aria-hidden="true"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                {repo.stargazerCount}
              </span>
            )}
            <span className="mono-label">Updated {updatedAt}</span>
          </div>
        </div>
      </a>
    </FadeIn>
  )
}

export default async function Projects() {
  const repos = await fetchPinnedRepos()

  return (
    <section id="projects" className="section">
      <div className="container-inner">
        {/* Header */}
        <FadeIn>
          <div style={{ marginBottom: '3rem' }}>
            <span className="section-eyebrow">What I Build</span>
            <h2 className="section-heading mb-3">Smart Contract Systems</h2>
            <p className="section-sub">
              Every project is a system — not a script. Architecture-first, security-considered,
              evidence-backed.
            </p>
            <div className="mono-label mt-3" style={{ opacity: 0.5 }}>
              Auto-pulled from{' '}
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--cherry-pink)', textDecoration: 'none' }}
              >
                github.com/thenameisdevair
              </a>{' '}
              · Updates every 6 hours
            </div>
          </div>
        </FadeIn>

        {/* Repo grid */}
        {repos.length === 0 ? (
          <div className="fallback-state">
            GitHub data temporarily unavailable. Check back shortly.
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))',
              gap: '1.25rem',
            }}
          >
            {repos.map((repo, i) => (
              <RepoCard key={repo.name} repo={repo} index={i} />
            ))}
          </div>
        )}

        {/* View all CTA */}
        <FadeIn delay={0.3}>
          <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
              style={{ display: 'inline-flex' }}
            >
              View all repositories on GitHub ↗
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
