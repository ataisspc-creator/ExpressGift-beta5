# ExpressGift

## Overview
ExpressGift is a Next.js 15 web application for gift cards (in French: "Cartes cadeaux gratuites pour vos jeux favoris"). The app features a password-protected interface.

## Tech Stack
- **Framework**: Next.js 15.3.5 with Turbopack
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4 with shadcn/ui components
- **UI Libraries**: Radix UI, Framer Motion, React Three Fiber
- **Database**: Drizzle ORM with libSQL client
- **Authentication**: better-auth

## Project Structure
```
src/
├── app/           # Next.js App Router pages
├── components/    # React components
├── hooks/         # Custom React hooks
├── lib/           # Utility functions
└── visual-edits/  # Visual editing components
```

## Running the App
- **Development**: `npm run dev` (runs on port 5000)
- **Production Build**: `npm run build`
- **Production Start**: `npm run start`

## Configuration
- Dev server binds to `0.0.0.0:5000`
- All dev origins allowed for Replit proxy compatibility
- Remote image patterns allow all HTTP/HTTPS sources

## Deployment
- Uses autoscale deployment target
- Build: `npm run build`
- Start: `npm run start`
