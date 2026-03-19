// ============================================================
// lib/medium.ts — Medium RSS feed integration.
// Parsed server-side to avoid CORS. Returns normalised articles.
// Revalidates every 24 hours via ISR.
// ============================================================

export type MediumArticle = {
  title: string
  link: string
  pubDate: string
  preview: string
  thumbnail?: string
  categories: string[]
}

const MEDIUM_FEED_URL = 'https://medium.com/feed/@0xdevair'
const MAX_ARTICLES = 6
const PREVIEW_LENGTH = 160

export async function fetchMediumArticles(): Promise<MediumArticle[]> {
  try {
    // Fetch the RSS feed server-side
    const res = await fetch(
      `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(MEDIUM_FEED_URL)}&api_key=&count=${MAX_ARTICLES}`,
      {
        next: { revalidate: 86400 }, // ISR: 24 hours
      }
    )

    if (!res.ok) {
      console.error(`[medium.ts] RSS fetch error: ${res.status}`)
      return getFallbackArticles()
    }

    const json = await res.json()

    if (json.status !== 'ok' || !Array.isArray(json.items)) {
      console.warn('[medium.ts] RSS response malformed or empty')
      return getFallbackArticles()
    }

    return json.items.slice(0, MAX_ARTICLES).map((item: any) => ({
      title: item.title ?? 'Untitled',
      link: item.link ?? 'https://medium.com/@0xdevair',
      pubDate: item.pubDate ?? '',
      preview: stripHtml(item.description ?? item.content ?? '').slice(0, PREVIEW_LENGTH) + '…',
      thumbnail: item.thumbnail || extractFirstImage(item.content ?? '') || undefined,
      categories: Array.isArray(item.categories) ? item.categories.slice(0, 3) : [],
    }))
  } catch (err) {
    console.error('[medium.ts] Fetch failed:', err)
    return getFallbackArticles()
  }
}

// ── Helpers ──────────────────────────────────────────────────────────────────

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim()
}

function extractFirstImage(html: string): string | null {
  const match = html.match(/<img[^>]+src="([^"]+)"/)
  return match ? match[1] : null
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

// ── Fallback ─────────────────────────────────────────────────────────────────

function getFallbackArticles(): MediumArticle[] {
  return [
    {
      title: 'Writing on Medium — @0xdevair',
      link: 'https://medium.com/@0xdevair',
      pubDate: new Date().toISOString(),
      preview:
        'Articles on smart contract systems, cryptographic security, protocol design, and the mathematics of decentralised finance.',
      categories: ['web3', 'solidity'],
    },
  ]
}
