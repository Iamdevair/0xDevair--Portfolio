'use client'

import { motion } from 'framer-motion'
import { siteConfig } from '@/content/siteConfig'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: 'easeOut', delay },
  }),
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center section"
      style={{ paddingTop: '8rem', paddingBottom: '6rem' }}
    >
      {/* Ambient glow behind hero */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, hsla(332, 51%, 72%, 0.06) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="container-inner relative z-10 w-full">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex items-center gap-3 mb-8"
          >
            <span className="section-eyebrow" style={{ marginBottom: 0 }}>
              {siteConfig.handle}
            </span>
            <span className="mono-label" style={{ color: 'var(--text-tertiary)' }}>
              ·
            </span>
            <span className="mono-label">Blockchain Developer</span>
          </motion.div>

          {/* Primary headline */}
          <motion.h1
            custom={0.1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="font-display font-bold mb-6 leading-tight"
            style={{
              fontSize: 'clamp(2.2rem, 6vw, 4rem)',
              color: 'var(--text-primary)',
            }}
          >
            Building economic systems{' '}
            <span className="gradient-text">engineered to outlast time.</span>
          </motion.h1>

          {/* Thesis */}
          <motion.p
            custom={0.2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-lg mb-3"
            style={{
              color: 'var(--text-secondary)',
              lineHeight: 1.7,
              maxWidth: '640px',
            }}
          >
            {siteConfig.thesis}
          </motion.p>

          {/* Forward signal */}
          <motion.p
            custom={0.3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mono-label mb-10"
            style={{ maxWidth: '560px', lineHeight: 1.6 }}
          >
            {siteConfig.forwardSignal}
          </motion.p>

          {/* CTAs */}
          <motion.div
            custom={0.4}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex flex-wrap gap-4"
          >
            <a href="#projects" className="btn-primary">
              View Projects
            </a>
            <a href="#writing" className="btn-ghost">
              Read Writing
            </a>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
              style={{ gap: '0.4rem' }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
              GitHub
            </a>
          </motion.div>

          {/* Three pillars — below CTAs */}
          <motion.div
            custom={0.55}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex flex-wrap gap-x-8 gap-y-2 mt-16 pt-10"
            style={{ borderTop: '1px solid var(--border-subtle)' }}
          >
            {siteConfig.pillars.map((pillar) => (
              <div key={pillar.label} className="flex items-center gap-2">
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: 'var(--cherry-pink)' }}
                />
                <span className="mono-label" style={{ color: 'var(--text-secondary)' }}>
                  {pillar.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
