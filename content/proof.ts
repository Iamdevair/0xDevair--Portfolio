// ============================================================
// proof.ts — Proof strip items shown below the hero.
// Keep these high-signal and accurate. Each item is one
// short, scannable claim. Do not pad with weak metrics.
// ============================================================

export type ProofItem = {
  label: string
  value: string
  description?: string
}

export const proofItems: ProofItem[] = [
  {
    value: '15K+',
    label: 'Audience reached',
    description: 'Across Medium, X, and Telegram',
  },
  {
    value: '5K+',
    label: 'Users onboarded',
    description: 'Into Web3 systems and tools',
  },
  {
    value: '7-Contract',
    label: 'ARES Protocol',
    description: 'Secure treasury execution system, 21 passing Foundry tests',
  },
  {
    value: 'TrustVault',
    label: 'Milestone escrow system',
    description: 'Full Hardhat + Foundry test suite with invariant testing',
  },
  {
    value: 'Cohort XIV',
    label: 'Web3Bridge',
    description: 'Active smart contract developer in training',
  },
  {
    value: 'Open source',
    label: 'All major work public',
    description: 'Every system built in the open',
  },
]
