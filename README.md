# sidrathod.xyz

A chat-first personal portfolio website. Your homepage is a conversational AI that answers questions about you using only curated content you provide.

Built with Next.js 15, Vercel AI SDK, and Google Gemini.

## Features

- **Chat-first homepage** — visitors interact with an AI that knows about you
- **MDX content pipeline** — write your bio, projects, and blogs in Markdown
- **Slash commands** — `/projects`, `/blogs`, `/linkedin`, `/links`, `/help`, `/clear`
- **Structured LLM output** — Zod schema validation, citation enforcement, URL stripping
- **Rate limiting** — per-IP sliding window via Upstash Redis
- **Security headers** — CSP, HSTS, X-Frame-Options via middleware
- **SEO pages** — static `/projects` and `/blogs` routes for search engines

## Quick Start

```bash
# 1. Clone and install
git clone https://github.com/rathoresids/sidrathod.xyz.git
cd sidrathod.xyz
pnpm install

# 2. Set up environment variables
cp .env.example .env.local
# Fill in your API keys (see below)

# 3. Set up the database
pnpm db:push

# 4. Build the knowledge base and run
pnpm build:kb
pnpm dev
```

## Environment Variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Description |
|---|---|
| `DATABASE_URL` | Neon Postgres connection string |
| `GOOGLE_GENERATIVE_AI_API_KEY` | Google Gemini API key |
| `UPSTASH_REDIS_REST_URL` | Upstash Redis REST URL |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis REST token |
| `IP_HASH_SALT` | Random string for IP hashing |
| `CHAT_LOGGING_ENABLED` | `true` to enable chat logging |

## Customization

All places that need your personal info are marked with `// ─── CUSTOMIZE` comments. Search for `CUSTOMIZE` to find them all.

### Content (MDX files in `content/`)

| File | What to change |
|---|---|
| `content/bio.mdx` | Your name, bio, skills, education, contact |
| `content/timeline.mdx` | Your career timeline |
| `content/links.json` | Your social links |
| `content/projects/*.mdx` | Your projects (one file per project) |
| `content/blogs/*.mdx` | Your blog posts |

After editing content, run `pnpm build:kb` to regenerate the knowledge base.

### Code

| File | What to change |
|---|---|
| `src/lib/chat/system-prompt.ts` | `OWNER_NAME` and `OWNER_EMAIL` constants |
| `src/components/layout/sidebar.tsx` | Name and LinkedIn URL |
| `src/components/layout/mobile-sidebar.tsx` | Name and LinkedIn URL |
| `src/components/widgets/socials-widget.tsx` | Social link URLs |
| `src/lib/chat/commands/linkedin.ts` | LinkedIn URL |
| `src/lib/chat/fallbacks.ts` | LinkedIn URL |
| `src/app/layout.tsx` | Site title and `metadataBase` domain |
| `src/app/page.tsx` | Terminal title |
| `src/app/sitemap.ts` | `BASE_URL` domain |
| `src/app/robots.ts` | Sitemap URL domain |
| `scripts/seed-sections.ts` | Database seed data |

## Tech Stack

Next.js 15 | React 19 | TypeScript | Tailwind 4 | shadcn/ui | Vercel AI SDK | Google Gemini | Drizzle ORM | Neon Postgres | Upstash Redis

## License

MIT
