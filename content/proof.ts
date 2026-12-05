export type ProofItem = {
  metric: string
  title: string
  detail: string
  href?: string
  status?: 'verified' | 'shipped'
}

export const proofItems: ProofItem[] = [
  {
    metric: 'UHI11',
    title: 'Uniswap Hook Incubator',
    detail: 'Completed Atrium Academy / Uniswap Foundation cohort & shipped CuratorVault hook',
    href: 'https://github.com/Iamdevair/curator-vault',
    status: 'shipped',
  },
  {
    metric: '1 Unique + 7 Dupes',
    title: 'Lendvest Bug Bounty',
    detail: 'Confirmed valid Low (F-14 accounting drift) + 7 valid duplicates cross-referenced on HackenProof',
    status: 'verified',
  },
  {
    metric: '34+ Stars',
    title: 'Open-Source AI & Audit Tooling',
    detail: 'timesfm3-mcp (16★), DeTest (15★), and PrePosv (3★, endorsed by auditor Pashov)',
    href: 'https://github.com/Iamdevair/DeTest',
    status: 'shipped',
  },
  {
    metric: 'Cohort XIV',
    title: 'Web3Bridge Alumnus',
    detail: 'Graduated intensive Solidity & protocol engineering cohort in Lagos (May 2026)',
    href: 'https://github.com/Iamdevair/ARES-Protocol',
    status: 'verified',
  },
]
