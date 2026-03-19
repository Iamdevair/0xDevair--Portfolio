// ============================================================
// siteConfig.ts — The single source of truth for 0xdevair.xyz
// Edit this file to update identity, links, proof, and stack.
// Never scatter these values across components.
// ============================================================

export const siteConfig = {
  // ── Identity ──────────────────────────────────────────────
  name: 'Devair',
  handle: '0xdevair',
  primaryRole: 'Blockchain Developer',
  secondaryRole: 'Economic Intelligence Architect',
  headline: 'Devair — Blockchain Developer & Economic Intelligence Architect',
  thesis: 'I design economic systems built on mathematics and Solidity, engineered to outlast time.',
  forwardSignal:
    'Currently: smart contract infrastructure, DeFi protocol design, and the foundations of agentic autonomous finance.',

  // ── Identities (About pillars) ────────────────────────────
  pillars: [
    {
      label: 'Builder',
      description:
        'Designing and shipping smart contract systems from architecture through deployment and testing.',
    },
    {
      label: 'Researcher',
      description:
        'Studying cryptographic primitives, protocol economics, and the mathematics of decentralised systems.',
    },
    {
      label: 'Writer',
      description:
        'Translating technical depth into clear, durable ideas for builders and thinkers in the Web3 space.',
    },
  ],

  // ── About paragraphs ─────────────────────────────────────
  about: {
    primary:
      'I am building toward Economic Intelligence Systems Architecture — the design of resilient economic systems that combine mathematical reasoning, smart contract implementation, agentic AI, and durable infrastructure thinking. Every project, essay, and diagram I produce is a step toward that.',
    secondary:
      'Agentic AI is not a buzzword to me. It is the entry point to a different kind of economic future — one where systems execute with precision, adapt to market structure, and operate without requiring constant human intervention. My work is preparation for that future.',
  },

  // ── GitHub ────────────────────────────────────────────────
  github: {
    username: 'thenameisdevair',
    apiEndpoint: '/api/github',
  },

  // ── Medium ───────────────────────────────────────────────
  medium: {
    username: '@0xdevair',
    feedUrl: 'https://medium.com/feed/@0xdevair',
    apiEndpoint: '/api/medium',
  },

  // ── Social links ─────────────────────────────────────────
  links: {
    github: 'https://github.com/thenameisdevair',
    twitter: 'https://twitter.com/0xdevair',
    telegram: 'https://t.me/OxDevair',
    medium: 'https://medium.com/@0xdevair',
    dune: 'https://dune.com/devair_md',
    email: 'mailto:okechiemmanuel23@gmail.com',
  },

  // ── Build stack layers ───────────────────────────────────
  stack: [
    {
      layer: 'Protocol Design',
      items: ['System architecture', 'Mechanism design', 'Mathematical modelling', 'Tokenomics'],
    },
    {
      layer: 'Smart Contract Development',
      items: ['Solidity', 'Foundry', 'Hardhat', 'OpenZeppelin', 'EIP standards'],
    },
    {
      layer: 'Security & Testing',
      items: [
        'Fuzz testing',
        'Invariant testing',
        'CEI pattern',
        'Reentrancy guards',
        'Merkle proofs',
        'ECDSA / EIP-712',
      ],
    },
    {
      layer: 'Data & Analytics',
      items: ['Python', 'Web3.py', 'Dune Analytics', 'The Graph', 'On-chain research'],
    },
    {
      layer: 'Infrastructure',
      items: ['Alchemy', 'Infura', 'QuickNode', 'IPFS', 'Vercel', 'Next.js'],
    },
  ],
} as const
