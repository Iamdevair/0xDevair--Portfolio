import { NextResponse } from 'next/server'
import { fetchMediumArticles } from '@/lib/medium'

export const revalidate = 86400 // 24 hours

export async function GET() {
  try {
    const articles = await fetchMediumArticles()
    return NextResponse.json(articles, {
      headers: {
        'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=172800',
      },
    })
  } catch (err) {
    console.error('[api/medium] Error:', err)
    return NextResponse.json(
      { error: 'Failed to fetch Medium data' },
      { status: 500 }
    )
  }
}
