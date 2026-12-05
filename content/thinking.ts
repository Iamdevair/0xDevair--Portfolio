export type SecurityFindingSummary = {
  program: string
  period: string
  summary: string
  highlights: string[]
}

export const securityResearch: SecurityFindingSummary = {
  program: 'Lendvest Smart Contract Bug Bounty',
  period: 'Apr – May 2026',
  summary:
    'Independent security review of Lendvest lending, liquidation, and Aave integration contracts, cross-referenced against the HackenProof audit contest.',
  highlights: [
    'Confirmed Valid Low (F-14): Identified totalLenderQTUnutilized accounting drift across lending operations.',
    '7 Independently Discovered Valid Duplicates: Uncovered RAY vs. WAD scale mismatch (F-01), emergencyClaimCLAave underflow (F-03), LiquidationProxy phantom quoteToken (F-04), epoch rollover MAX_ORDERS bypass (F-05), Chainlink Functions LINK drain (F-07), rescue-path Aave withdrawal skip (F-08), and unmatched collateral accounting.',
  ],
}

export type ArchitectureEntry = {
  title: string
  category: string
  summary: string
  url: string
  linkLabel: string
  tags: string[]
  date: string
}

export const thinkingEntries: ArchitectureEntry[] = [
  {
    title: 'ARES Protocol — 7-Contract Treasury Architecture',
    category: 'System Diagram',
    summary:
      'Layered trust boundaries across AresProtocol, MultisigAuth, SigVerifier, Timelock Queue, Vault, MerkleDistributor, and Guard — backed by 21 Foundry tests.',
    url: 'https://miro.com/app/board/uXjVG1ApT10=/',
    linkLabel: 'Inspect Miro board',
    tags: ['Solidity', 'Multisig', 'Merkle', 'Timelock'],
    date: 'Mar 2026',
  },
  {
    title: 'TrustVault — Milestone Escrow & Reputation Isolation',
    category: 'System Diagram',
    summary:
      'Separating factory deployment from escrow execution and dispute resolution from reputation scoring so failure modes remain strictly isolated.',
    url: 'https://miro.com/app/board/uXjVG1GVIdI=/',
    linkLabel: 'Inspect Miro board',
    tags: ['Escrow', 'Invariants', 'Foundry', 'Hardhat'],
    date: 'Feb 2026',
  },
  {
    title: 'Balancer V2 LBP Mathematical & Contract Code Review',
    category: 'Protocol Teardown',
    summary:
      'First-principles derivation of weighted math schedules in Liquidity Bootstrapping Pools mapped directly to Balancer V2 vault and pool Solidity contracts.',
    url: 'https://iamdevair.medium.com',
    linkLabel: 'Read on Medium',
    tags: ['AMM Math', 'Balancer V2', 'DeFi', 'Code Review'],
    date: 'Apr 2026',
  },
  {
    title: 'Composable ERC-8004 Multi-Agent Provenance',
    category: 'Agent Infrastructure',
    summary:
      'Designing on-chain identity, service attestations, IPFS provenance, and deny-by-default KeeperHub settlement for autonomous agent networks.',
    url: 'https://github.com/Iamdevair/erc8004-network-indexer',
    linkLabel: 'View indexer repo',
    tags: ['ERC-8004', 'x402', 'IPFS', 'Agents'],
    date: 'Jul 2026',
  },
]
