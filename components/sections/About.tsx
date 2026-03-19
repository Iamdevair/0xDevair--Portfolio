import FadeIn from '@/components/FadeIn'
import { siteConfig } from '@/content/siteConfig'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-inner">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))',
            gap: '4rem',
            alignItems: 'start',
          }}
        >
          {/* Left — identity narrative */}
          <div>
            <FadeIn>
              <span className="section-eyebrow">Identity</span>
              <h2 className="section-heading mb-6">
                Builder × Researcher × Writer
              </h2>

              {/* Three pillars */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                {siteConfig.pillars.map((pillar) => (
                  <div
                    key={pillar.label}
                    style={{
                      display: 'flex',
                      gap: '1rem',
                      alignItems: 'flex-start',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-block',
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        background: 'var(--cherry-pink)',
                        marginTop: '0.4rem',
                        flexShrink: 0,
                      }}
                    />
                    <div>
                      <span
                        className="font-semibold"
                        style={{ fontSize: '0.9rem', color: 'var(--text-primary)', display: 'block' }}
                      >
                        {pillar.label}
                      </span>
                      <span className="mono-label" style={{ lineHeight: 1.6 }}>
                        {pillar.description}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <p
                style={{
                  color: 'var(--text-secondary)',
                  lineHeight: 1.75,
                  fontSize: '0.95rem',
                  marginBottom: '1rem',
                }}
              >
                {siteConfig.about.primary}
              </p>
              <p
                style={{
                  color: 'var(--text-secondary)',
                  lineHeight: 1.75,
                  fontSize: '0.95rem',
                }}
              >
                {siteConfig.about.secondary}
              </p>
            </FadeIn>
          </div>

          {/* Right — stack layers */}
          <FadeIn delay={0.15}>
            <div>
              <span className="section-eyebrow">Build Surface</span>
              <h3
                className="font-display font-bold mb-6"
                style={{ fontSize: '1.2rem', color: 'var(--text-primary)' }}
              >
                Technical Competence by Layer
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {siteConfig.stack.map((layer, i) => (
                  <div
                    key={layer.layer}
                    className="card"
                    style={{ padding: '1rem 1.25rem' }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'baseline',
                        gap: '0.75rem',
                        marginBottom: '0.5rem',
                      }}
                    >
                      <span
                        className="mono-label"
                        style={{ color: 'var(--cherry-pink)', fontSize: '0.65rem' }}
                      >
                        L{i + 1}
                      </span>
                      <span
                        className="font-semibold"
                        style={{ fontSize: '0.82rem', color: 'var(--text-primary)' }}
                      >
                        {layer.layer}
                      </span>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                      {layer.items.map((item) => (
                        <span key={item} className="mono-label">
                          {item}
                        </span>
                      ))}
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
