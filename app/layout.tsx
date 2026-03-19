import type { Metadata } from 'next'
import { Inter, Outfit, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://0xdevair.xyz'),
  title: {
    default: 'Devair — Blockchain Developer & Economic Intelligence Architect',
    template: '%s | 0xdevair',
  },
  description:
    'I design economic systems built on mathematics and Solidity, engineered to outlast time. Smart contract infrastructure, DeFi protocol design, and the foundations of agentic autonomous finance.',
  keywords: [
    'blockchain developer',
    'smart contracts',
    'Solidity',
    'DeFi',
    'Web3',
    'economic intelligence',
    'autonomous finance',
    'Foundry',
    'Hardhat',
    '0xdevair',
  ],
  authors: [{ name: 'Devair', url: 'https://github.com/thenameisdevair' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://0xdevair.xyz',
    siteName: '0xdevair',
    title: 'Devair — Blockchain Developer & Economic Intelligence Architect',
    description:
      'I design economic systems built on mathematics and Solidity, engineered to outlast time.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: '0xdevair — Blockchain Developer & Economic Intelligence Architect',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Devair — Blockchain Developer & Economic Intelligence Architect',
    description:
      'I design economic systems built on mathematics and Solidity, engineered to outlast time.',
    creator: '@0xdevair',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-bg-primary text-text-primary antialiased">{children}</body>
    </html>
  )
}
