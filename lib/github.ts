export type Language = {
  name: string
  color: string
}

export type PinnedRepo = {
  name: string
  displayTitle: string
  category: string
  description: string
  url: string
  stargazerCount: number
  primaryLanguage: Language
  topics: string[]
  updatedAt: string
  featured?: boolean
  highlight?: string
}

const LANG_COLORS: Record<string, string> = {
  Solidity: '#D4845A',
  Python: '#4B8BBE',
  TypeScript: '#3178C6',
  JavaScript: '#E6C04C',
  Rust: '#DEA584',
}

type CuratedSpec = {
  name: string
  displayTitle: string
  category: string
  description: string
  defaultLang: string
  defaultStars: number
  topics: string[]
  featured?: boolean
  highlight?: string
  defaultUpdated: string
}

const CURATED_REPOS: CuratedSpec[] = [
  {
    name: 'curator-vault',
    displayTitle: 'CuratorVault (Uniswap v4 Hook)',
    category: 'DeFi Protocol · Uniswap v4',
    description:
      'Actively managed Uniswap v4 hook system shipped for the Atrium Academy / Uniswap Foundation UHI11 Hookathon. Implements transparent inventory-skew dynamic fees (SkewFee) to compensate LPs for adverse selection without opaque off-chain curation.',
    defaultLang: 'Solidity',
    defaultStars: 0,
    topics: ['Uniswap v4', 'Solidity', 'Foundry', 'Dynamic Fees'],
    featured: true,
    highlight: 'UHI11 Capstone',
    defaultUpdated: '2026-12-02',
  },
  {
    name: 'DeTest',
    displayTitle: 'DeTest & PrePosv Audit Suite',
    category: 'Smart Contract Security Tooling',
    description:
      'Foundry-integrated smart contract security runner (DeTest, 15★) paired with contract-architecture classification (PrePosv, 3★) for targeted Pashov-style vulnerability reviews. Publicly endorsed by auditor Pashov.',
    defaultLang: 'Solidity',
    defaultStars: 15,
    topics: ['Foundry', 'Auditing', 'Security', 'Pashov Skills'],
    featured: true,
    highlight: 'Pashov-Endorsed · 18★ Suite',
    defaultUpdated: '2026-10-20',
  },
  {
    name: 'timesfm3-mcp',
    displayTitle: 'TimesFM-3 MCP Server',
    category: 'AI Agent Infrastructure · MCP',
    description:
      'Open-source Model Context Protocol (MCP) server exposing univariate and joint multivariate time-series forecasting with q10–q90 quantile intervals and optional covariates to AI agents.',
    defaultLang: 'Python',
    defaultStars: 16,
    topics: ['MCP', 'Python', 'Forecasting', 'AI Agents'],
    highlight: '16★ Open Source',
    defaultUpdated: '2026-11-19',
  },
  {
    name: 'miligents',
    displayTitle: 'MiliGents Autonomous Network',
    category: 'Agentic Finance · ETHGlobal Open Agents',
    description:
      'Three Dockerized CrewAI agents coordinating over AXL P2P with 0G decentralized storage and ERC-7857 iNFT strategy versioning. All on-chain writes settle through a deny-by-default KeeperHub policy contract.',
    defaultLang: 'Python',
    defaultStars: 0,
    topics: ['CrewAI', 'ERC-7857', '0G Storage', 'Policy-Gated'],
    highlight: 'ETHGlobal Build',
    defaultUpdated: '2026-12-03',
  },
  {
    name: 'ARES-Protocol',
    displayTitle: 'ARES Treasury Execution Protocol',
    category: 'Smart Contract Security Core',
    description:
      '7-contract treasury execution architecture combining multisig governance, EIP-712 signature verification, Merkle distribution, and a timelock execution queue. Verified across 21 passing Foundry tests.',
    defaultLang: 'Solidity',
    defaultStars: 0,
    topics: ['Solidity', 'Multisig', 'Merkle Proofs', 'Foundry'],
    highlight: 'Web3Bridge XIV Capstone',
    defaultUpdated: '2026-03-11',
  },
  {
    name: 'Double-Diamond',
    displayTitle: 'Double-Diamond (ERC-2535)',
    category: 'Modular Upgradable Architecture',
    description:
      'Full ERC-2535 Diamond proxy ecosystem modularizing Cut, Loupe, Ownership, ERC-20, NFT, Marketplace, Staking, and Multisig facets over collision-safe AppStorage with Foundry test coverage.',
    defaultLang: 'Solidity',
    defaultStars: 0,
    topics: ['ERC-2535', 'AppStorage', 'Solidity', 'Foundry'],
    defaultUpdated: '2026-04-03',
  },
  {
    name: 'ArcGate',
    displayTitle: 'ArcGate & x402 Payment Rails',
    category: 'Machine-to-Machine Payments',
    description:
      'x402-gated API gateway and agentic payment SDKs enabling autonomous agents to negotiate and settle HTTP 402 micropayments across EVM and Solana.',
    defaultLang: 'TypeScript',
    defaultStars: 0,
    topics: ['x402', 'Agent Payments', 'TypeScript', 'API Gateway'],
    defaultUpdated: '2026-12-03',
  },
  {
    name: '-Aeco',
    displayTitle: 'Aeco Sentiment Oracle',
    category: 'Live Mainnet Deployment · Celo',
    description:
      'On-chain AI sentiment oracle deployed live on Celo mainnet with MiniPay support and automated 2-hour Grok API oracle update cycles.',
    defaultLang: 'Solidity',
    defaultStars: 0,
    topics: ['Celo Mainnet', 'Oracle', 'MiniPay', 'Solidity'],
    highlight: 'Live on Celo',
    defaultUpdated: '2026-06-11',
  },
]

export async function fetchPinnedRepos(): Promise<PinnedRepo[]> {
  let liveMap = new Map<string, any>()

  try {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'Iamdevair-portfolio',
    }
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
    }

    const res = await fetch(
      'https://api.github.com/users/Iamdevair/repos?per_page=100&sort=updated',
      {
        headers,
        next: { revalidate: 21600 },
      }
    )

    if (res.ok) {
      const data = await res.json()
      if (Array.isArray(data)) {
        for (const repo of data) {
          if (repo?.name) {
            liveMap.set(String(repo.name).toLowerCase(), repo)
          }
        }
      }
    }
  } catch (err) {
    console.warn('[github.ts] Falling back to static repo metadata:', err)
  }

  return CURATED_REPOS.map((spec) => {
    const live = liveMap.get(spec.name.toLowerCase())
    const langName = live?.language || spec.defaultLang
    const extraPrePosvStars =
      spec.name === 'DeTest' ? (liveMap.get('preposv')?.stargazers_count ?? 3) : 0
    const baseStars = live?.stargazers_count ?? spec.defaultStars

    return {
      name: spec.name,
      displayTitle: spec.displayTitle,
      category: spec.category,
      description: spec.description,
      url: live?.html_url || `https://github.com/Iamdevair/${spec.name}`,
      stargazerCount: baseStars + extraPrePosvStars,
      primaryLanguage: {
        name: langName,
        color: LANG_COLORS[langName] || '#8E96A4',
      },
      topics:
        Array.isArray(live?.topics) && live.topics.length > 0
          ? live.topics.slice(0, 4)
          : spec.topics,
      updatedAt: live?.pushed_at || live?.updated_at || spec.defaultUpdated,
      featured: spec.featured,
      highlight: spec.highlight,
    }
  })
}

export function formatUpdatedAt(iso: string): string {
  const date = new Date(iso)
  if (isNaN(date.getTime())) return iso
  return date.toLocaleDateString('en-GB', {
    month: 'short',
    year: 'numeric',
  })
}
