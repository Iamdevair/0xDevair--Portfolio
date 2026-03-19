'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

type Props = {
  children: React.ReactNode
  delay?: number
  className?: string
  style?: React.CSSProperties
  direction?: 'up' | 'none'
}

export default function FadeIn({
  children,
  delay = 0,
  className,
  style,
  direction = 'up',
}: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const initial =
    direction === 'up'
      ? { opacity: 0, y: 28 }
      : { opacity: 0 }

  const animate = inView
    ? { opacity: 1, y: 0 }
    : initial

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={animate}
      transition={{ duration: 0.6, ease: 'easeOut', delay }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  )
}
