import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Resume / CV',
  description:
    'Official PDF resumes for Iamdevair (Emmanuel Okechi) — Smart Contract, AI Agent Infrastructure & Security Tooling Engineer.',
}

export default function CVLayout({ children }: { children: React.ReactNode }) {
  return children
}
