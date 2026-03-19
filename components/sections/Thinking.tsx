'use client'

import FadeIn from '@/components/FadeIn'
import { thinkingEntries, type ThinkingType } from '@/content/thinking'

const TYPE_CONFIG: Record<
  ThinkingType,
  { label: string; color: string; icon: React.ReactNode }
> = {
  architecture: {
    label: 'Architecture',
    color: 'hsl(213, 93%, 68%)',
    icon: (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  math: {
    label: 'Mathematics',
    color: 'hsl(260, 70%, 72%)',
    icon: (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M4 19L20 5M8 5h12v12" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  design: {
    label: 'Design Reasoning',
    color: 'hsl(332, 51%, 72%)',
    icon: (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" strokeLinecap="round" />
      </svg>
    ),
  },
  research: {
    label: 'Research',
    color: 'hsl(170, 60%, 60%)',
    icon: (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  note: {
    label: 'Note',
    color: 'hsl(45, 80%, 65%)',
    icon: (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
}

function ThinkingCard({ entry, index }: { entry: (typeof thinkingEntries)[number]; index: number }) {
  const typeConfig = TYPE_CONFIG[entry.type]

  return (
    <FadeIn delay={index * 0.08}>
      <div
        className="card"
        style={{
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          position: 'relative',
        }}
      >
        {/* Type badge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            marginBottom: '1rem',
            padding: '0.2rem 0.6rem',
            borderRadius: '4px',
            background: `${typeConfig.color}15`,
            border: `1px solid ${typeConfig.color}30`,
            alignSelf: 'flex-start',
          }}
        >
          <span style={{ color: typeConfig.color, display: 'flex', alignItems: 'center' }}>
            {typeConfig.icon}
          </span>
          <span
            style={{
              fontFamily: 'var(--font-jetbrains), monospace',
              fontSize: '0.62rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: typeConfig.color,
              fontWeight: 600,
            }}
          >
            {typeConfig.label}
          </span>
        </div>

        {/* Title */}
        <h3
          className="font-display font-semibold mb-3"
          style={{
            fontSize: '0.95rem',
            color: 'var(--text-primary)',
            lineHeight: 1.4,
          }}
        >
          {entry.title}
        </h3>

        {/* Summary */}
        <p
          style={{
            fontSize: '0.82rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.7,
            flexGrow: 1,
            marginBottom: '1.25rem',
          }}
        >
          {entry.summary}
        </p>

        {/* Tags */}
        {entry.tags.length > 0 && (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.35rem',
              marginBottom: '1rem',
            }}
          >
            {entry.tags.map((tag) => (
              <span key={tag} className="tag-pill">
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Footer */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid var(--border-subtle)',
            paddingTop: '0.75rem',
          }}
        >
          <span className="mono-label">{entry.date ?? ''}</span>

          {entry.url ? (
            <a
              href={entry.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mono-label"
              style={{
                color: 'var(--cherry-pink)',
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem',
                transition: 'opacity 0.2s ease',
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = '0.7')}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = '1')}
            >
              View diagram ↗
            </a>
          ) : (
            <span className="mono-label" style={{ color: 'var(--text-tertiary)' }}>
              Internal note
            </span>
          )}
        </div>
      </div>
    </FadeIn>
  )
}

export default function Thinking() {
  return (
    <section id="thinking" className="section">
      <div className="container-inner">
        {/* Header */}
        <FadeIn>
          <div style={{ marginBottom: '3rem' }}>
            <span className="section-eyebrow">How I Think</span>
            <h2 className="section-heading mb-3">Architecture & Reasoning</h2>
            <p className="section-sub">
              The differentiator. Systems thinkers leave a reasoning trail. Here is mine —
              architecture diagrams, mathematical foundations, and design decisions in the open.
            </p>
          </div>
        </FadeIn>

        {/* Cards grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))',
            gap: '1.25rem',
          }}
        >
          {thinkingEntries.map((entry, i) => (
            <ThinkingCard key={entry.title} entry={entry} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
