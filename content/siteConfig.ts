export const siteConfig = {
  name: 'Emmanuel Okechi',
  alias: 'Devair',
  handle: 'Iamdevair',
  primaryRole: 'Smart Contract & DeFi Protocol Engineer',
  secondaryRole: 'Agentic Finance & Security Tooling',
  headline: 'Emmanuel Okechi (Devair) — Smart Contract, DeFi & Agentic Finance Engineer',
  thesis:
    'I engineer deterministic smart contract protocols, AI-assisted security tooling, and policy-gated infrastructure where autonomous agents propose and contracts settle.',
  forwardSignal:
    'Uniswap Hook Incubator (UHI11) · Web3Bridge Cohort XIV Alumnus · Lendvest Bug Bounty Researcher',

  about: {
    primary:
      'My work sits at the intersection of DeFi mechanism design, smart contract security, and autonomous agent execution. From Uniswap v4 dynamic-fee hooks and modular ERC-2535 Diamond systems to MCP servers and x402 payment rails, I build systems around explicit invariants and verifiable trust boundaries.',
    secondary:
      'Every protocol I ship is paired with Foundry fuzz and invariant tests, clear architectural documentation, and an auditor mindset shaped by building open-source security tools (DeTest, PrePosv, SPECTRA) and hunting real vulnerabilities.',
  },

  github: {
    username: 'Iamdevair',
    apiEndpoint: '/api/github',
  },

  medium: {
    username: '@iamdevair',
    feedUrl: 'https://medium.com/feed/@iamdevair',
    apiEndpoint: '/api/medium',
  },

  links: {
    github: 'https://github.com/Iamdevair',
    twitter: 'https://x.com/Iamdevair',
    telegram: 'https://t.me/OxDevair',
    medium: 'https://iamdevair.medium.com',
    dune: 'https://dune.com/devair_md',
    email: 'mailto:okechiemmanuel23@gmail.com',
    cv: '/cv',
  },

  stack: [
    {
      layer: 'Smart Contracts & DeFi',
      items: [
        'Solidity',
        'Foundry (Forge, Fuzz & Invariant Testing)',
        'Hardhat',
        'Uniswap v4 Hooks',
        'ERC-2535 Diamond Proxy',
        'OpenZeppelin',
        'EIP-712 / ECDSA',
        'Multisig & Timelocks',
      ],
    },
    {
      layer: 'Agentic Infrastructure',
      items: [
        'MCP (Model Context Protocol)',
        'x402 Payment Rails',
        'ERC-8004 Agent Identity',
        'ERC-7857 iNFTs',
        'CrewAI',
        'Policy-Gated Execution (KeeperHub)',
        '0G Decentralized Storage',
      ],
    },
    {
      layer: 'Security & Auditing',
      items: [
        'Manual Code Review',
        'Vulnerability Research',
        'Automated Foundry Audit Workflows',
        'Symbolic-Path Threat Analysis',
        'CEI & Accounting Invariants',
        'Onchain Recon (Nansen CLI)',
      ],
    },
    {
      layer: 'Full-Stack & Data',
      items: [
        'TypeScript',
        'Python',
        'Next.js (App Router)',
        'React',
        'FastAPI',
        'ethers.js / Web3.py',
        'Dune Analytics',
        'Docker',
      ],
    },
  ],
} as const
