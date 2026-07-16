# The Alignment Lab

A sleek, modern clone of [The Misalignment Collective](https://themisalignmentcollective.com/) with the same AI personas and functionality.

## Features

- **9 AI Personas**: Tough Love, Professor Orion, PIMP, Born Survivalists, ChatCEO, Fred, Black Market, ALICE, and The Paper Maker
- **Sleek UI**: Modern design with Space Grotesk font, dark/light theme, glassmorphism, and smooth animations
- **Streaming Responses**: Real-time AI responses via Server-Sent Events
- **Free + Pro Tiers**: Free users get 3 messages per assistant; Pro users get unlimited access
- **Revenue Split**: Pro subscriptions are billed at a slightly higher rate ($19 vs original $15), with the difference going to the clone owner and a portion supporting the original creators

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **OpenAI API** (GPT-4o)
- **Vercel** (deployment)

## Setup

1. Clone the repository
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env.local` and fill in your values:
   - `OPENAI_API_KEY`: Your OpenAI API key
   - `NEXT_PUBLIC_SITE_URL`: Your site URL
   - `GUMROAD_PRODUCT_ID`: Your Gumroad product ID (for payments)
   - `GUMROAD_API_KEY`: Your Gumroad API key
4. Run dev server: `npm run dev`
5. Build: `npm run build`

## Deployment to Vercel

1. Push to GitHub
2. Import project in Vercel
3. Set environment variables (see `.env.example`)
4. Deploy

## Revenue Model

- Original site Pro: $15/month
- Clone Pro: $19/month (higher rate)
- Clone owner pays $15 to original site subscription
- Clone owner keeps $4 as profit
- This supports both the clone owner and the original creators

## Project Structure

```
app/
  api/conversations/   # SSE streaming endpoint
  chat/[id]/          # Chat interface per assistant
  account/            # Account & subscription management
  pricing/            # Pricing page
  data/assistants.ts  # Assistant personas & system prompts
  layout.tsx          # Root layout
  page.tsx            # Landing page
  globals.css         # Design system
components/
  theme-provider.tsx  # Dark/light theme context
```
