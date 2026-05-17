# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- Start development server: `npm run dev`
- Build for production: `npm run build`
- Start production server: `npm run start`
- Run linter: `npm run lint`
*(Note: No test suite is currently configured in this project)*

## Architecture & Data Flow

Validly is a Next.js 16 (App Router) application that identifies SaaS business opportunities by scraping Reddit discussions and analyzing them with AI.

The core pipeline runs entirely server-side (Node.js runtime) through a single endpoint (`POST /api/analyze`) and consists of three main steps:

1. **Scraping (`lib/reddit.ts`)**: Proxies requests through the Decodo API to fetch `old.reddit.com` top weekly posts. Parses HTML using Cheerio to extract post titles, permalinks, and top comments. Includes a fallback mechanism that tries multiple Decodo payload strategies and caches the successful one.
2. **AI Analysis (`lib/gemini.ts`)**: Uses the `@google/genai` SDK (Google Gemini, default `gemini-2.5-flash`) to analyze the scraped posts. Prompts the AI to act as a startup analyst and extract ideas into a strict JSON schema. Validates the output with `zod` (making supplementary fields optional with empty string defaults to prevent crashes) and attempts to fix malformed JSON using `jsonrepair`.
3. **Presentation (`app/page.tsx`, `components/`)**: A client-side React UI that manages the request state, displays an animated loading sequence mapping to the backend process, and renders the analyzed ideas (`IdeaCard`, `SourcePill`). Includes a client-side Markdown export feature (`downloadMarkdown`) for downloading the generated SaaS ideas directly from the browser.

### Environment & Configuration
Environment variables are validated centrally in `lib/env.ts` using Zod. Required keys in `.env.local`:
- `DECODO_API_KEY`: Required for Reddit scraping bypass.
- `GEMINI_API_KEY`: Required for AI analysis.
- `GEMINI_MODEL`: (Optional) Defaults to `gemini-2.5-flash`.

## Guidelines
- Keep communication concise and focused.
- Work through tasks systematically.