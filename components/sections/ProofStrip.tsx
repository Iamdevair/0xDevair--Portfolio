import FadeIn from '@/components/FadeIn'
import { proofItems } from '@/content/proof'

export default function ProofStrip() {
  return (
    <section
      id="proof"
      style={{
        padding: '3rem 0',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
        background: 'var(--bg-secondary)',
      }}
    >
      <div className="container-inner">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {proofItems.map((item, i) => (
            <FadeIn key={item.label} delay={i * 0.07}>
              <div
                style={{
                  padding: '1.25rem',
                  borderRadius: '10px',
                  background: 'var(--bg-tertiary)',
                  border: '1px solid var(--border)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Subtle cherry accent top bar */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '2px',
                    background: 'var(--cherry-pink)',
                    opacity: 0.4,
                  }}
                />
                <div
                  className="font-display font-bold mb-1"
                  style={{
                    fontSize: '1.3rem',
                    color: 'var(--cherry-pink)',
                    fontFamily: 'var(--font-jetbrains), monospace',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {item.value}
                </div>
                <div
                  className="font-semibold mb-1"
                  style={{ fontSize: '0.8rem', color: 'var(--text-primary)' }}
                >
                  {item.label}
                </div>
                {item.description && (
                  <div className="mono-label" style={{ lineHeight: 1.5 }}>
                    {item.description}
                  </div>
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
