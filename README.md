# 0xdevair.xyz — Living Portfolio System

> Blockchain Developer & Economic Intelligence Architect

Built on Next.js 14 App Router · TypeScript · Tailwind CSS · Vercel

---

## Architecture

Single-page application with 8 sections. Content comes from three sources:

| Source | What | Frequency |
|--------|------|-----------|
| `content/siteConfig.ts` | Identity, links, stack | Manual (rare) |
| `content/proof.ts` | Proof strip items | Manual (occasional) |
| `content/thinking.ts` | How I Think entries | Manual (occasional) |
| `content/vision.ts` | Long-term direction | Manual (rare) |
| GitHub GraphQL API | Pinned repositories | Auto — every 6 hours |
| Medium RSS Feed | Latest articles | Auto — every 24 hours |

---

## Local Development

```bash
# 1. Clone and install
git clone https://github.com/thenameisdevair/0xdevair-portfolio
cd 0xdevair-portfolio
npm install

# 2. Set up environment variables
cp .env.example .env.local
# Edit .env.local — add your GITHUB_TOKEN

# 3. Run dev server
npm run dev
# → http://localhost:3000
```

---

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GITHUB_TOKEN` | Yes | GitHub PAT with `read:user` + `public_repo` scopes |
| `NEXT_PUBLIC_GITHUB_USERNAME` | No | Defaults to `thenameisdevair` |
| `NEXT_PUBLIC_MEDIUM_USERNAME` | No | Defaults to `@0xdevair` |

Create your token at: https://github.com/settings/tokens

---

## Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard:
# Project → Settings → Environment Variables
# Add: GITHUB_TOKEN, NEXT_PUBLIC_GITHUB_USERNAME
```

---

## Updating Content

### New project appears on site
1. Push repo to GitHub
2. Pin it at: github.com/thenameisdevair → Edit profile → Pin repositories
3. Wait up to 6 hours for ISR, or trigger a redeploy on Vercel

### Add manual description override
Edit `lib/github.ts` → `repoOverrides` array. No component changes needed.

### New Medium article appears
Publish on Medium. Appears within 24 hours automatically.

### Update identity copy / links
Edit `content/siteConfig.ts`. One file, no component changes.

### Add a "How I Think" entry
Edit `content/thinking.ts`. Add an entry to the array. No component changes.

### Update proof strip
Edit `content/proof.ts`. No component changes.

### Update vision / long-term direction
Edit `content/vision.ts`. No component changes.

---

## Project Structure

```
0xdevair-portfolio/
├── app/
│   ├── page.tsx              # Main page — server component
│   ├── layout.tsx            # Root layout, fonts, SEO metadata
│   ├── globals.css           # Design tokens + utility classes
│   └── api/
│       ├── github/route.ts   # GitHub API handler
│       └── medium/route.ts   # Medium RSS handler
├── components/
│   ├── Nav.tsx               # Sticky navigation
│   ├── FloatingBlossoms.tsx  # Cherry blossom particle system
│   ├── FadeIn.tsx            # Scroll-triggered animation wrapper
│   └── sections/
│       ├── Hero.tsx
│       ├── ProofStrip.tsx
│       ├── About.tsx
│       ├── Projects.tsx      # GitHub-powered
│       ├── Writing.tsx       # Medium RSS-powered
│       ├── Thinking.tsx      # Local content
│       ├── Vision.tsx        # Local content
│       └── Connect.tsx
├── lib/
│   ├── github.ts             # GitHub GraphQL fetch + types
│   └── medium.ts             # RSS fetch + types
└── content/                  # ← Edit these files to update content
    ├── siteConfig.ts         # Identity, links, stack, pillars
    ├── proof.ts              # Proof strip items
    ├── thinking.ts           # How I Think entries
    └── vision.ts             # Long-term direction
```

---

## GitHub Pinning Strategy (v1)

| Pin | Repo | Status |
|-----|------|--------|
| 1 | ares-protocol | Push + document before launch |
| 2 | trustvault-protocol | Push + document before launch |
| 3–4 | Strong Solidity repos | From existing work |
| 5 | 0xdevair-portfolio | Meta + frontend evidence |
| 6 | Rotating | Most recently updated relevant project |

---

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v3 + CSS custom properties
- **Fonts**: Inter + Outfit + JetBrains Mono (via `next/font`)
- **Animation**: Framer Motion (scroll-triggered + canvas particles)
- **Deployment**: Vercel (ISR with 6h / 24h revalidation)
- **Data**: GitHub GraphQL API v4 + Medium RSS via rss2json

---

*0xdevair Portfolio · v1.0 · March 2026*
