import { NextResponse } from 'next/server'
import { fetchPinnedRepos } from '@/lib/github'

export const revalidate = 21600 // 6 hours

export async function GET() {
  try {
    const repos = await fetchPinnedRepos()
    return NextResponse.json(repos, {
      headers: {
        'Cache-Control': 'public, s-maxage=21600, stale-while-revalidate=43200',
      },
    })
  } catch (err) {
    console.error('[api/github] Error:', err)
    return NextResponse.json(
      { error: 'Failed to fetch GitHub data' },
      { status: 500 }
    )
  }
}
