import FadeIn from '@/components/FadeIn'
import { vision } from '@/content/vision'

export default function Vision() {
  return (
    <section
      id="vision"
      className="section"
      style={{
        background: 'var(--bg-secondary)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          bottom: '-100px',
          right: '-100px',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, hsla(332, 51%, 72%, 0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
        aria-hidden="true"
      />

      <div className="container-inner">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 440px), 1fr))',
            gap: '4rem',
            alignItems: 'start',
          }}
        >
          {/* Left — statement */}
          <FadeIn>
            <span className="section-eyebrow">{vision.eyebrow}</span>
            <h2 className="section-heading mb-6">{vision.heading}</h2>

            <blockquote
              style={{
                borderLeft: '3px solid var(--cherry-pink)',
                paddingLeft: '1.25rem',
                marginBottom: '2rem',
                color: 'var(--cherry-pink)',
                fontSize: '1rem',
                fontStyle: 'italic',
                lineHeight: 1.65,
              }}
            >
              {vision.statement}
            </blockquote>

            {vision.paragraphs.map((para, i) => (
              <p
                key={i}
                style={{
                  color: 'var(--text-secondary)',
                  lineHeight: 1.8,
                  fontSize: '0.95rem',
                  marginBottom: i < vision.paragraphs.length - 1 ? '1rem' : 0,
                }}
              >
                {para}
              </p>
            ))}
          </FadeIn>

          {/* Right — milestone timeline */}
          <FadeIn delay={0.15}>
            <div>
              <span className="section-eyebrow">Trajectory</span>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0', marginTop: '1rem' }}>
                {vision.milestones.map((milestone, i) => (
                  <div
                    key={milestone.label}
                    style={{
                      display: 'flex',
                      gap: '1.5rem',
                      position: 'relative',
                    }}
                  >
                    {/* Timeline line + dot */}
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <div
                        style={{
                          width: '12px',
                          height: '12px',
                          borderRadius: '50%',
                          background: i === 0 ? 'var(--cherry-pink)' : 'var(--border)',
                          border: `2px solid ${i === 0 ? 'var(--cherry-pink)' : 'var(--border)'}`,
                          boxShadow: i === 0 ? '0 0 12px var(--cherry-glow)' : 'none',
                          marginTop: '0.25rem',
                          flexShrink: 0,
                        }}
                      />
                      {i < vision.milestones.length - 1 && (
                        <div
                          style={{
                            width: '1px',
                            flexGrow: 1,
                            minHeight: '48px',
                            background: 'var(--border)',
                            margin: '4px 0',
                          }}
                        />
                      )}
                    </div>

                    {/* Content */}
                    <div style={{ paddingBottom: i < vision.milestones.length - 1 ? '1.5rem' : 0 }}>
                      <span
                        className="mono-label"
                        style={{
                          color: i === 0 ? 'var(--cherry-pink)' : 'var(--text-tertiary)',
                          display: 'block',
                          marginBottom: '0.25rem',
                          fontWeight: 600,
                        }}
                      >
                        {milestone.label}
                      </span>
                      <p
                        style={{
                          fontSize: '0.85rem',
                          color: 'var(--text-secondary)',
                          lineHeight: 1.6,
                        }}
                      >
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
