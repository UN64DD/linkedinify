# LinkedInify

**Turn normal sentences into LinkedIn sentences.**

Because every accomplishment deserves a 200-word essay with at least three rocket emojis.

## What Is This?

LinkedInify is a web app that transforms your boring, normal sentences into hilariously exaggerated LinkedIn-style language. Pick a mode, dial up the intensity, and watch your sentences get LinkedInified.

**Input:** "I finished my project and it works."

**Output:** "🚀 Thrilled to reflect on how I leveraged my semester break as an opportunity to architect, develop, and bring a scalable digital solution to life — transforming an initial idea into a tangible product while embracing continuous learning, innovation, and growth."

## Features

- **7 Transformation Modes** — LinkedIn Ass, Professional, Humble Brag, Startup Founder, Corporate Manager, Tech Bro, Inspirational
- **Intensity Slider** — Control how aggressively LinkedInified your sentence becomes (0-100)
- **LinkedIn-ness Score** — Get a humorous breakdown of your post's corporate energy
- **Copy to Clipboard** — One-click copy with feedback
- **Regenerate** — Don't like it? Try again
- **Responsive Design** — Works on desktop and mobile
- **Dark Mode** — Automatic dark/light based on system preference

## Tech Stack

- [Next.js](https://nextjs.org) (App Router)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Lucide React](https://lucide.dev) for icons
- OpenAI API (or compatible) via environment variable

## Local Setup

### Prerequisites

- Node.js 18+
- npm
- An OpenAI API key (or compatible API)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/linkedinify.git
cd linkedinify

# Install dependencies
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```
AI_API_KEY=sk-your-api-key-here
```

Or copy the example:

```bash
cp .env.example .env.local
```

Then edit `.env.local` and add your API key.

**Important:** Never commit your `.env.local` file. It is already in `.gitignore`.

### Running the App

```bash
# Development
npm run dev

# Production build
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
linkedinify/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Main page (client component)
│   │   ├── layout.tsx            # Root layout with metadata
│   │   ├── globals.css           # Tailwind + custom styles
│   │   └── api/
│   │       └── generate/
│   │           └── route.ts      # AI generation API endpoint
│   ├── components/
│   │   ├── Hero.tsx              # Landing hero section
│   │   ├── InputBox.tsx          # Text input with char counter
│   │   ├── ModeSelector.tsx      # Transformation mode dropdown
│   │   ├── IntensitySlider.tsx   # LinkedIn intensity slider
│   │   ├── GenerateButton.tsx    # Generate action button
│   │   ├── ResultCard.tsx        # Generated result display
│   │   ├── LinkedInScore.tsx     # Score breakdown visualization
│   │   └── Examples.tsx          # Before/after examples
│   └── lib/
│       ├── ai.ts                 # AI API integration
│       ├── prompts.ts            # Prompt builder + mode definitions
│       └── utils.ts              # Utility functions
├── .env.example                  # Environment variable template
└── README.md
```

## How It Works

1. Type a normal sentence
2. Choose a transformation mode
3. Dial the intensity slider
4. Click "LinkedInify"
5. Receive an unnecessarily sophisticated LinkedIn sentence
6. Copy it and pretend you learned something about leadership

## API

### POST /api/generate

**Request:**

```json
{
  "text": "I went to the gym.",
  "mode": "linkedin-ass",
  "intensity": 75
}
```

**Response:**

```json
{
  "result": "💪 Invested in myself today by prioritizing consistency...",
  "score": 82
}
```

**Modes:** `linkedin-ass`, `professional`, `humble-brag`, `startup-founder`, `corporate-manager`, `tech-bro`, `inspirational`

**Intensity:** Integer 0-100

## Future Improvements

- User accounts and saved generations
- Usage limits and rate limiting
- Multiple AI providers
- Shareable generated posts
- Chrome extension
- LinkedIn post formatter

## License

MIT
