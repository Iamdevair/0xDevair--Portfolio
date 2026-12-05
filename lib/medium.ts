export type MediumArticle = {
  title: string
  link: string
  pubDate: string
  preview: string
  categories: string[]
  publication?: string
}

const MEDIUM_FEED_URL = 'https://medium.com/feed/@iamdevair'
const MAX_ARTICLES = 6
const PREVIEW_LENGTH = 165

function unwrapCdata(val: string): string {
  return val.replace(/^<!\[CDATA\[([\s\S]*?)\]\]>$/i, '$1').trim()
}

function extractTag(block: string, tag: string): string {
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i')
  const match = block.match(re)
  return match ? unwrapCdata(match[1].trim()) : ''
}

function extractAllTags(block: string, tag: string): string[] {
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'gi')
  const out: string[] = []
  let match: RegExpExecArray | null
  while ((match = re.exec(block)) !== null) {
    const cleaned = unwrapCdata(match[1].trim())
    if (cleaned) out.push(cleaned)
  }
  return out
}

export async function fetchMediumArticles(): Promise<MediumArticle[]> {
  try {
    const res = await fetch(MEDIUM_FEED_URL, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; DevairPortfolio/2.0)',
        Accept: 'application/rss+xml, application/xml, text/xml',
      },
      next: { revalidate: 86400 },
    })

    if (!res.ok) {
      return getFallbackArticles()
    }

    const xml = await res.text()
    const itemMatches = xml.match(/<item>([\s\S]*?)<\/item>/gi)
    if (!itemMatches || itemMatches.length === 0) {
      return getFallbackArticles()
    }

    const parsed: MediumArticle[] = itemMatches.slice(0, MAX_ARTICLES).map((itemXml) => {
      const title = decodeEntities(extractTag(itemXml, 'title')) || 'Untitled'
      const link = extractTag(itemXml, 'link') || 'https://iamdevair.medium.com'
      const pubDate = extractTag(itemXml, 'pubDate')
      const rawHtml =
        extractTag(itemXml, 'content:encoded') || extractTag(itemXml, 'description')
      const clean = stripHtml(rawHtml)
      const categories = extractAllTags(itemXml, 'category').slice(0, 3)

      return {
        title,
        link,
        pubDate,
        preview:
          clean.length > PREVIEW_LENGTH ? clean.slice(0, PREVIEW_LENGTH).trim() + '…' : clean,
        categories,
      }
    })

    return parsed.length > 0 ? parsed : getFallbackArticles()
  } catch (err) {
    console.warn('[medium.ts] RSS fallback used:', err)
    return getFallbackArticles()
  }
}

function decodeEntities(str: string): string {
  return str
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
}

function stripHtml(html: string): string {
  return decodeEntities(
    html
      .replace(/<figure[\s\S]*?<\/figure>/gi, ' ')
      .replace(/<[^>]*>/g, ' ')
  )
    .replace(/\s+/g, ' ')
    .trim()
}

export function formatPubDate(pubDate: string): string {
  if (!pubDate) return ''
  const d = new Date(pubDate)
  if (isNaN(d.getTime())) return pubDate
  return d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function getFallbackArticles(): MediumArticle[] {
  return [
    {
      title: 'Understanding DeFi: DEXes are two machines, not one product.',
      link: 'https://iamdevair.medium.com',
      pubDate: '2026-09-26',
      preview:
        'A first-principles architectural breakdown separating price discovery and liquidity state from trade routing and settlement in decentralized exchanges.',
      categories: ['DeFi', 'DEX Architecture'],
    },
    {
      title: 'Deconstructing the Future: A First Principles Journey into AI Agents and Blockchain',
      link: 'https://iamdevair.medium.com',
      pubDate: '2026-07-21',
      preview:
        'Why autonomous AI agents require deterministic settlement rails, cryptographic identity, and policy-bounded execution environments.',
      categories: ['AI Agents', 'Blockchain'],
    },
    {
      title: 'Balancer V2 LiquidityBootstrappingPool mathematical approach and contract code review',
      link: 'https://iamdevair.medium.com',
      pubDate: '2026-04-16',
      preview:
        'Deriving dynamic weight-shifting curves in Balancer V2 LBPs and tracing invariant enforcement directly through the Solidity contracts.',
      categories: ['Balancer V2', 'Solidity', 'Math'],
    },
    {
      title: 'Exploring Ethereum Virtual Machine (EVM) Opcodes: A Structured Study with 50 Solidity Assembly Examples',
      link: 'https://iamdevair.medium.com',
      pubDate: '2026-03-31',
      preview:
        'Hands-on study of stack, memory, storage, and call opcodes in Yul / inline assembly to build intuition for gas optimization and low-level security.',
      categories: ['EVM', 'Assembly', 'Solidity'],
    },
    {
      title: 'A Guide to Ethereum core concepts: Accounts, Gas, Blocks, Transactions and the EVM',
      link: 'https://iamdevair.medium.com',
      pubDate: '2026-02-05',
      preview:
        'Featured in Block Magnates — a ground-up technical reference on Ethereum state transitions, gas accounting, and execution semantics.',
      categories: ['Ethereum', 'Block Magnates'],
      publication: 'Block Magnates',
    },
    {
      title: 'Building a Composable ERC-8004 Multi-Agent Network: Identity, Attestations, and IPFS Provenance',
      link: 'https://iamdevair.medium.com',
      pubDate: '2025-11-06',
      preview:
        'Designing verifiable multi-agent coordination on EVM using ERC-8004 identity registries, on-chain attestations, and IPFS artifact provenance.',
      categories: ['ERC-8004', 'Multi-Agent', 'IPFS'],
    },
  ]
}
