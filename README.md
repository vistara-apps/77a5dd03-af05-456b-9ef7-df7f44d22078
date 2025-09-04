# Remix - AI Growth Hacker

A Next.js Base Mini App for generating AI-powered ad variations and automatically posting them to social platforms.

## Features

- **AI-Powered Ad Generation**: Upload a product image and generate 3-5 distinct ad variations with AI
- **Automated Social Posting**: Post generated ads to Farcaster and other decentralized social platforms
- **Basic Performance Insights**: Track engagement and performance metrics
- **Modern UI**: Beautiful, responsive interface with glassmorphism design
- **Base Integration**: Built on Base blockchain with OnchainKit

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- OpenRouter API key for AI generation
- OnchainKit API key for Base integration
- (Optional) Supabase project for data storage
- (Optional) Pinata account for IPFS storage
- (Optional) Neynar API key for Farcaster posting

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy environment variables:
   ```bash
   cp .env.example .env.local
   ```

4. Fill in your API keys in `.env.local`

5. Run the development server:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Architecture

### Components

- `ImageUploader`: Handle product image uploads with drag & drop
- `AdCard`: Display generated ad variations with social media preview
- `ProgressIndicator`: Show loading states during AI generation
- `SocialFeedPreview`: Preview how ads will look on social platforms
- `Sidebar`: Navigation and app branding
- `StatsCard`: Display performance metrics

### API Routes

- `/api/generate-ads`: Generate ad variations using OpenAI
- `/api/post-to-farcaster`: Post ads to Farcaster via Neynar API

### Data Model

- **User**: User profiles with wallet addresses
- **UploadedImage**: Stored product images
- **GeneratedAd**: AI-generated ad variations with metadata

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS with custom design system
- **Blockchain**: Base via OnchainKit
- **AI**: OpenRouter API (Google Gemini & DALL-E)
- **Database**: Supabase (PostgreSQL)
- **Storage**: Pinata IPFS
- **Social**: Farcaster via Neynar API

## Business Model

Pay-per-generation model:
- $0.10 per ad variation generated
- Optional premium tier: $5/month for higher volume
- Micro-transactions for granular cost control

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details
