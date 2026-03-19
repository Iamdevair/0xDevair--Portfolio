'use client'

import { useState } from 'react'
import FadeIn from '@/components/FadeIn'
import { formatPubDate, type MediumArticle } from '@/lib/medium'
import { siteConfig } from '@/content/siteConfig'

function ArticleCard({ article, index }: { article: MediumArticle; index: number }) {
  const [hovered, setHovered] = useState(false)

  return (
    <FadeIn delay={index * 0.07}>
      <a
        href={article.link}
        target="_blank"
        rel="noopener noreferrer"
        className="card"
        style={{
          display: 'block',
          padding: '1.25rem 1.5rem',
          textDecoration: 'none',
          cursor: 'pointer',
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Top row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '1rem',
            marginBottom: hovered ? '0.75rem' : '0',
            transition: 'margin 0.25s ease',
          }}
        >
          <div style={{ flexGrow: 1 }}>
            {/* Categories */}
            {article.categories.length > 0 && (
              <div
                style={{
                  display: 'flex',
                  gap: '0.4rem',
                  flexWrap: 'wrap',
                  marginBottom: '0.6rem',
                }}
              >
                {article.categories.slice(0, 2).map((cat) => (
                  <span key={cat} className="tag-pill">
                    {cat}
                  </span>
                ))}
              </div>
            )}

            {/* Title */}
            <h3
              className="font-display font-semibold"
              style={{
                fontSize: '0.95rem',
                color: hovered ? 'var(--cherry-pink)' : 'var(--text-primary)',
                lineHeight: 1.45,
                transition: 'color 0.2s ease',
              }}
            >
              {article.title}
            </h3>
          </div>

          {/* Arrow */}
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            style={{
              color: hovered ? 'var(--cherry-pink)' : 'var(--text-tertiary)',
              transition: 'color 0.2s ease, transform 0.2s ease',
              transform: hovered ? 'translate(2px, -2px)' : 'none',
              flexShrink: 0,
              marginTop: '0.15rem',
            }}
            aria-hidden="true"
          >
            <path d="M7 17L17 7M17 7H7M17 7v10" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* Hover preview — smooth height transition */}
        <div
          style={{
            maxHeight: hovered ? '80px' : '0',
            overflow: 'hidden',
            transition: 'max-height 0.3s ease',
          }}
        >
          <p
            style={{
              fontSize: '0.82rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.65,
              paddingBottom: '0.75rem',
            }}
          >
            {article.preview}
          </p>
        </div>

        {/* Date — always visible */}
        <div
          className="mono-label"
          style={{
            borderTop: '1px solid var(--border-subtle)',
            paddingTop: '0.6rem',
            marginTop: hovered ? '0' : '0.75rem',
            transition: 'margin 0.25s ease',
          }}
        >
          {formatPubDate(article.pubDate)}
        </div>
      </a>
    </FadeIn>
  )
}

type Props = {
  articles: MediumArticle[]
}

export function WritingClient({ articles }: Props) {
  return (
    <section id="writing" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container-inner">
        {/* Header */}
        <FadeIn>
          <div style={{ marginBottom: '3rem' }}>
            <span className="section-eyebrow">What I Write</span>
            <h2 className="section-heading mb-3">Technical Writing & Research</h2>
            <p className="section-sub">
              Translating depth into clarity. Smart contract systems, cryptography, protocol
              economics, and the mathematics of decentralised infrastructure.
            </p>
            <div className="mono-label mt-3" style={{ opacity: 0.5 }}>
              Auto-pulled from{' '}
              <a
                href={siteConfig.links.medium}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--cherry-pink)', textDecoration: 'none' }}
              >
                medium.com/@0xdevair
              </a>{' '}
              · Updates every 24 hours
            </div>
          </div>
        </FadeIn>

        {/* Article grid */}
        {articles.length === 0 ? (
          <div className="fallback-state">
            Medium feed temporarily unavailable.{' '}
            <a
              href={siteConfig.links.medium}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--cherry-pink)' }}
            >
              Read directly on Medium ↗
            </a>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))',
              gap: '1rem',
            }}
          >
            {articles.map((article, i) => (
              <ArticleCard key={article.link} article={article} index={i} />
            ))}
          </div>
        )}

        {/* View all CTA */}
        <FadeIn delay={0.3}>
          <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
            <a
              href={siteConfig.links.medium}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
              style={{ display: 'inline-flex' }}
            >
              View all articles on Medium ↗
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
