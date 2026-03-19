// ============================================================
// lib/github.ts — GitHub GraphQL API v4 integration.
// Fetches pinned repositories for thenameisdevair.
// Called server-side only. Never expose GITHUB_TOKEN to client.
// ============================================================

export type Language = {
  name: string
  color: string
}

export type PinnedRepo = {
  name: string
  description: string | null
  url: string
  stargazerCount: number
  primaryLanguage: Language | null
  topics: string[]
  updatedAt: string
  // Manual override fields (from projectsOverride.ts)
  overrideDescription?: string
  highlight?: string
}

const GITHUB_GRAPHQL_ENDPOINT = 'https://api.github.com/graphql'

const PINNED_REPOS_QUERY = `
  query {
    user(login: "${process.env.NEXT_PUBLIC_GITHUB_USERNAME || 'thenameisdevair'}") {
      pinnedItems(first: 6, types: REPOSITORY) {
        nodes {
          ... on Repository {
            name
            description
            url
            stargazerCount
            primaryLanguage {
              name
              color
            }
            repositoryTopics(first: 5) {
              nodes {
                topic {
                  name
                }
              }
            }
            updatedAt
          }
        }
      }
    }
  }
`

export async function fetchPinnedRepos(): Promise<PinnedRepo[]> {
  const token = process.env.GITHUB_TOKEN

  if (!token) {
    console.warn('[github.ts] GITHUB_TOKEN not set — falling back to mock data')
    return getFallbackRepos()
  }

  try {
    const res = await fetch(GITHUB_GRAPHQL_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': '0xdevair-portfolio',
      },
      body: JSON.stringify({ query: PINNED_REPOS_QUERY }),
      next: { revalidate: 21600 }, // ISR: 6 hours
    })

    if (!res.ok) {
      console.error(`[github.ts] API error: ${res.status} ${res.statusText}`)
      return getFallbackRepos()
    }

    const json = await res.json()

    if (json.errors) {
      console.error('[github.ts] GraphQL errors:', json.errors)
      return getFallbackRepos()
    }

    const nodes = json?.data?.user?.pinnedItems?.nodes ?? []

    const repos: PinnedRepo[] = nodes.map((node: any) => ({
      name: node.name,
      description: node.description,
      url: node.url,
      stargazerCount: node.stargazerCount,
      primaryLanguage: node.primaryLanguage,
      topics: node.repositoryTopics?.nodes?.map((n: any) => n.topic.name) ?? [],
      updatedAt: node.updatedAt,
    }))

    // Apply manual overrides if projectsOverride.ts exists
    return applyOverrides(repos)
  } catch (err) {
    console.error('[github.ts] Fetch failed:', err)
    return getFallbackRepos()
  }
}

// ── Manual overrides ──────────────────────────────────────────────────────────
// When a repo description on GitHub is weak, override it here without
// touching the component layer.

type RepoOverride = {
  name: string
  overrideDescription?: string
  highlight?: string // e.g. "Anchor Project" | "Active Build" | "Capstone"
}

const repoOverrides: RepoOverride[] = [
  {
    name: 'ares-protocol',
    overrideDescription:
      'A 7-contract secure treasury execution system: AresProtocol, MultisigAuth, SigVerifier, Queue, Vault, MerkleDistributor, Guard. 21 passing Foundry tests. Capstone for Web3Bridge Cohort XIV.',
    highlight: 'Capstone',
  },
  {
    name: 'trustvault-protocol',
    overrideDescription:
      'Milestone-based escrow and reputation system. EscrowFactory, Escrow, Vault, ReputationRegistry, DisputeLibrary. Full Hardhat + Foundry test suite with invariant testing.',
    highlight: 'Anchor Project',
  },
]

function applyOverrides(repos: PinnedRepo[]): PinnedRepo[] {
  return repos.map((repo) => {
    const override = repoOverrides.find(
      (o) => o.name.toLowerCase() === repo.name.toLowerCase()
    )
    if (!override) return repo
    return {
      ...repo,
      overrideDescription: override.overrideDescription,
      highlight: override.highlight,
    }
  })
}

// ── Fallback data ─────────────────────────────────────────────────────────────
// Shown when GitHub API is unavailable. Keeps the page loading gracefully.

function getFallbackRepos(): PinnedRepo[] {
  return [
    {
      name: 'ares-protocol',
      description: null,
      overrideDescription:
        'A 7-contract secure treasury execution system with multisig governance, signature verification, Merkle distribution, and timelock queue. 21 passing Foundry tests.',
      url: 'https://github.com/thenameisdevair',
      stargazerCount: 0,
      primaryLanguage: { name: 'Solidity', color: '#aa6746' },
      topics: ['solidity', 'defi', 'multisig', 'foundry', 'security'],
      updatedAt: new Date().toISOString(),
      highlight: 'Capstone',
    },
    {
      name: 'trustvault-protocol',
      description: null,
      overrideDescription:
        'Milestone-based escrow and reputation system. Full Hardhat + Foundry test suite including fuzz and invariant tests.',
      url: 'https://github.com/thenameisdevair',
      stargazerCount: 0,
      primaryLanguage: { name: 'Solidity', color: '#aa6746' },
      topics: ['solidity', 'escrow', 'reputation', 'hardhat', 'foundry'],
      updatedAt: new Date().toISOString(),
      highlight: 'Anchor Project',
    },
    {
      name: '0xdevair-portfolio',
      description: null,
      overrideDescription:
        'This portfolio site. Next.js 14 App Router, TypeScript, Tailwind CSS. Automated GitHub and Medium ingestion. ISR with 6-hour revalidation.',
      url: 'https://github.com/thenameisdevair',
      stargazerCount: 0,
      primaryLanguage: { name: 'TypeScript', color: '#3178c6' },
      topics: ['nextjs', 'typescript', 'tailwind', 'portfolio'],
      updatedAt: new Date().toISOString(),
    },
  ]
}

// ── Formatters ────────────────────────────────────────────────────────────────

export function formatRepoName(name: string): string {
  return name
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (l) => l.toUpperCase())
}

export function formatUpdatedAt(iso: string): string {
  const date = new Date(iso)
  return date.toLocaleDateString('en-GB', {
    month: 'short',
    year: 'numeric',
  })
}
