# AI-Powered Personalized Learning Path Generator (Enhanced with Gamification)

A responsive Next.js 14+ (App Router) site built with Tailwind CSS v4 that visually explains the system architecture and user flow.

## Tech Stack
- Next.js 15 (App Router)
- React 19
- Tailwind CSS v4 (`@tailwindcss/postcss`)
- TypeScript
- lucide-react (icons)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open http://localhost:3000 in your browser.

## Project Structure
```
nextintern-2/
├─ app/
│  ├─ globals.css        # Tailwind v4 import + global styles
│  ├─ layout.tsx         # Root layout with sticky Navbar
│  └─ page.tsx           # Composed sections for the landing page
├─ components/
│  ├─ Navbar.tsx
│  ├─ Hero.tsx
│  ├─ Overview.tsx
│  ├─ Workflow.tsx       # Flow Breakdown (A–G)
│  ├─ Diagram.tsx
│  ├─ Features.tsx
│  ├─ Audience.tsx
│  └─ Footer.tsx
├─ public/
├─ next.config.ts
├─ postcss.config.mjs
├─ tsconfig.json
└─ package.json
```

## Sections
- Hero: Title, subtitle, description, CTAs (Explore Workflow, Get Started)
- Overview: Two-column layout (text + illustration) covering problem, scale, compliance
- Flow Breakdown: Cards for A–G blocks (Profile, AI/ML Engine, NCVET DB, Pathway, Gamification, Feedback & LMI, Output Dashboard)
- Diagram: Simple flow made with boxes and arrows
- Key Features: 4 feature cards (Scalability, Compliance, Gamification, AI Chatbot)
- Target Audience: Learners 17–25 highlighted
- Footer: Hackathon credits, contact, and social links

## Notes
- Smooth scrolling enabled via `html { scroll-behavior: smooth; }` in `app/globals.css` and sticky `Navbar` in `app/layout.tsx`.
- Icons provided by `lucide-react`.
- All sections are semantic and have unique IDs for in-page anchor navigation.
# ai-pathway-sih
