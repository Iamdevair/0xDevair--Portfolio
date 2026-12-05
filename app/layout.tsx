import type { Metadata } from 'next'
import { IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'

const plexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plex-sans',
  display: 'swap',
})

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plex-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://0x-devair-portfolio.vercel.app'),
  title: {
    default: 'Emmanuel Okechi (Devair) — Smart Contract & Agentic Finance Engineer',
    template: '%s | Emmanuel Okechi (Devair)',
  },
  description:
    'Solidity & DeFi protocol engineer building Uniswap v4 hooks, AI-assisted smart contract audit tooling (DeTest, PrePosv), and policy-gated agentic payment infrastructure (x402, ERC-8004, MCP).',
  keywords: [
    'Smart Contract Developer',
    'Solidity',
    'DeFi Protocol Engineer',
    'Uniswap v4 Hooks',
    'Foundry',
    'Smart Contract Security',
    'MCP',
    'x402',
    'ERC-8004',
    'Iamdevair',
    'Emmanuel Okechi',
  ],
  authors: [{ name: 'Emmanuel Okechi (Devair)', url: 'https://github.com/Iamdevair' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://0x-devair-portfolio.vercel.app',
    siteName: 'Emmanuel Okechi (Devair)',
    title: 'Emmanuel Okechi (Devair) — Smart Contract & Agentic Finance Engineer',
    description:
      'Deterministic smart contract protocols, AI-assisted security tooling, and policy-gated agent infrastructure.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Emmanuel Okechi (Devair) — Smart Contract & Agentic Finance Engineer',
    description:
      'Uniswap Hook Incubator (UHI11) · Web3Bridge Cohort XIV · Lendvest Bug Bounty Researcher.',
    creator: '@Iamdevair',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${plexSans.variable} ${plexMono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
