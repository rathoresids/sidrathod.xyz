# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Chat-first personal portfolio website template. The homepage is a conversational AI interface that answers questions about the owner using only curated content. Static `/projects` and `/blogs` pages exist for SEO. Built on Next.js 15 App Router with Vercel AI SDK streaming to Google Gemini.

## Commands

```bash
pnpm dev              # Dev server with Turbopack
pnpm build            # Full build (KB generation → Next.js build)
pnpm build:kb         # Regenerate knowledge base JSON from MDX content
pnpm lint             # ESLint
pnpm db:push          # Apply Drizzle schema to Neon Postgres
```

No test suite is configured yet.

## Architecture

### Content Pipeline

MDX files in `content/` (bio, timeline, projects, blogs) are the source of truth. `scripts/build-kb.ts` runs at **prebuild** and generates two JSON files consumed at runtime:
- `src/lib/kb/kb.public.json` — client-safe metadata (project cards, blog listings, timeline)
- `src/lib/kb/kb.server.json` — full source text for LLM context (guarded by `server-only`)

After editing any MDX in `content/`, run `pnpm build:kb` to regenerate the KB files.

### Chat Flow (POST /api/chat)

1. Validate session (IP hash + user agent)
2. Check rate limits (Upstash Redis, sliding window, 60/hour)
3. Log user message to Postgres
4. Build LLM context from `kb.server.json` sources
5. Load conversation history (last N messages)
6. Stream response from Gemini 2.0 Flash (max 1024 tokens)
7. Validate output with Zod schema — strip URLs, verify citation sourceIds
8. Log assistant message

### Slash Commands (Client-Side Only)

Handled in `chat-provider.tsx` before any API call: `/projects`, `/blogs`, `/linkedin`, `/links`, `/help`, `/clear`. These render deterministic UI blocks (cards, chips, timeline, links) — no LLM involved.

### UI Blocks System

`components/blocks/block-renderer.tsx` dispatches to typed block components: `TextBlock`, `CardsBlock`, `TimelineBlock`, `LinksBlock`, `ChipsBlock`. Blocks are returned by both slash commands and the chat API.

### Database (Neon Postgres + Drizzle ORM)

Three tables in `src/db/schema.ts`: `chatSessions`, `chatMessages` (JSONB content with `answerMarkdown` + `sourceIds[]`), `rateLimitEvents`. Queries live in `src/db/queries/`.

### Security Model

- System prompt enforces curated-only responses (no browsing, no external tools)
- Zod schema validation on all LLM output
- URL stripping from responses; citations must reference provided source IDs
- Middleware sets CSP, HSTS, X-Frame-Options, and other security headers
- IP hashing with SHA-256 + salt for rate limiting

## Key Path Aliases

`@/*` maps to `./src/*` (configured in `tsconfig.json`).

## Tech Stack

Next.js 15 · React 19 · TypeScript · Tailwind 4 · shadcn/ui (new-york style) · Vercel AI SDK · Google Gemini · Drizzle ORM · Neon Postgres · Upstash Redis · pnpm

## Environment Variables

Required in `.env.local` (see `.env.example`): `DATABASE_URL`, `GOOGLE_GENERATIVE_AI_API_KEY`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `IP_HASH_SALT`, `CHAT_LOGGING_ENABLED`.

## Customization

Search for `CUSTOMIZE` comments across the codebase to find all places that need your personal info (name, email, social links, domain).
