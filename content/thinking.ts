// ============================================================
// thinking.ts — Curated "How I Think" entries.
// Add new entries here. No layout code changes required.
// Each entry links to a deeper resource: Miro, GitHub, note.
// ============================================================

export type ThinkingType = 'architecture' | 'math' | 'design' | 'research' | 'note'

export type ThinkingEntry = {
  title: string
  summary: string
  type: ThinkingType
  url?: string
  tags: string[]
  date?: string
}

export const thinkingEntries: ThinkingEntry[] = [
  {
    title: 'ARES Protocol — System Architecture',
    summary:
      'How I designed a 7-contract secure treasury execution system with layered trust boundaries, multisig governance, signature verification, Merkle distribution, and a timelock queue. Every component justifies its existence.',
    type: 'architecture',
    url: 'https://miro.com/app/board/uXjVG1ApT10=/', // replace with public board link
    tags: ['solidity', 'multisig', 'treasury', 'security'],
    date: '2026-03',
  },
  {
    title: 'TrustVault — Milestone Escrow Design',
    summary:
      'A milestone-based escrow and reputation system. The architecture separates factory logic from escrow execution, dispute resolution from reputation scoring — each boundary chosen to isolate failure modes.',
    type: 'architecture',
    url: 'https://miro.com/app/board/uXjVG1GVIdI=/', // replace with public board link
    tags: ['escrow', 'reputation', 'factory pattern', 'invariants'],
    date: '2026-02',
  },
  {
    title: 'keccak256 Collision Attacks on encodePacked',
    summary:
      'Why abi.encodePacked is dangerous with dynamic types, how a malicious actor can construct two inputs that hash identically, and why abi.encode is the correct primitive for signature payloads.',
    type: 'math',
    tags: ['cryptography', 'keccak256', 'solidity', 'security'],
    date: '2026-01',
  },
  {
    title: 'CEI Pattern as a Trust Model',
    summary:
      'Checks-Effects-Interactions is not a style guide — it is a statement about trust boundaries. Writing state before calling external contracts encodes the assumption that external code should not be trusted to preserve your invariants.',
    type: 'design',
    tags: ['reentrancy', 'CEI', 'security patterns', 'invariants'],
    date: '2026-01',
  },
  {
    title: 'EIP-712 Domain Separation — Why it Exists',
    summary:
      'Typed structured data signing prevents signature replay across protocols and chains. The domain separator binds a signature to a specific contract, chain, and version. Without it, a valid ARES signature would be valid on any compatible protocol.',
    type: 'math',
    tags: ['EIP-712', 'ECDSA', 'signatures', 'security'],
    date: '2025-12',
  },
  {
    title: 'Autonomous Finance — What I Am Building Toward',
    summary:
      'Economic systems that execute without human intervention, grounded in mathematics, expressed in Solidity, augmented by agentic AI. Not DeFi automation — a different epistemic level. Notes on the long arc.',
    type: 'research',
    tags: ['autonomous finance', 'AI agents', 'economic systems', 'long-term'],
    date: '2026-03',
  },
]
