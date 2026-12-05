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
    default: 'Iamdevair — Smart Contract & Agentic Finance Engineer',
    template: '%s | Iamdevair',
  },
  description:
    'Deterministic Solidity protocols, Uniswap v4 hooks, AI-assisted smart contract audit tooling (DeTest, PrePosv), and policy-gated agentic payment infrastructure (x402, ERC-8004, MCP).',
  keywords: [
    'Iamdevair',
    'Devair',
    'Smart Contract Developer',
    'Solidity',
    'DeFi Protocol Engineer',
    'Uniswap v4 Hooks',
    'Foundry',
    'Smart Contract Security',
    'MCP',
    'x402',
    'ERC-8004',
  ],
  authors: [{ name: 'Iamdevair', url: 'https://github.com/Iamdevair' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://0x-devair-portfolio.vercel.app',
    siteName: 'Iamdevair',
    title: 'Iamdevair — Smart Contract & Agentic Finance Engineer',
    description:
      'Deterministic Solidity protocols, Uniswap v4 hooks, AI-assisted audit tooling, and x402 / MCP agent infrastructure.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Iamdevair — Smart Contract, DeFi & Agentic Finance Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Iamdevair — Smart Contract & Agentic Finance Engineer',
    description:
      'Uniswap Hook Incubator (UHI11) · Lendvest Bug Bounty · 34★ OSS Tooling · Web3Bridge XIV.',
    creator: '@Iamdevair',
    images: ['/og-image.png'],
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
