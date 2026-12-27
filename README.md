# Abdelrahman Khalid — Portfolio

Personal developer portfolio built with Next.js, React, TypeScript, Tailwind CSS, and Anime.js. All site content lives in a single typed configuration file so copy, projects, skills, and links can be updated without touching UI components.

Repository: https://github.com/II3boody/Portfolio-NEXT

## Overview

- Responsive single-page portfolio with smooth scroll progress and reveal animations
- Scroll-scrubbed motion powered by custom React hooks (`useReveal` and `useScrub`) and Anime.js
- Centralized, strongly typed content configuration in `src/data/site.ts`
- Optimized typography via `next/font/google` (`Bricolage Grotesque`)
- Downloadable CV served directly from `public/Abdelrahman_Khalid_CV.pdf`
- Open Graph metadata configured for clean link previews
- Built with Next.js App Router, Cache Components, and Partial Prefetching enabled

## Tech Stack

| Category | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| Library | React 19 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 |
| Animation | Anime.js 5 |
| Font | Bricolage Grotesque (`next/font/google`) |
| Linting | ESLint 10 (`eslint-config-next`) |

## Project Structure

```text
portfolio/
├── public/
│   ├── Abdelrahman_Khalid_CV.pdf
│   └── ak-logo-white.webp
├── src/
│   ├── app/
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Archive.tsx
│   │   ├── Contact.tsx
│   │   ├── Counter.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── Numbers.tsx
│   │   ├── Projects.tsx
│   │   ├── ScrollProgress.tsx
│   │   ├── Section.tsx
│   │   └── Skills.tsx
│   ├── data/
│   │   └── site.ts
│   └── hooks/
│       ├── useReveal.ts
│       └── useScrub.ts
├── eslint.config.mjs
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm (included with Node.js)

### Installation

```bash
git clone https://github.com/II3boody/Portfolio-NEXT.git
cd Portfolio-NEXT
npm install
```

### Development

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the production bundle |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint across the project |

## Customization

Edit `src/data/site.ts` to update:

- Personal details (`name`, `role`, `tagline`, `email`, `cv`, social links)
- About paragraphs and headline statistics
- Featured and supporting projects (`title`, `summary`, `problem`, `built`, `challenge`, `stack`, colors, and links)
- Skills groups and numbers section

Replace `public/Abdelrahman_Khalid_CV.pdf` and `public/ak-logo-white.webp` with your own assets as needed.

## Deployment

This project is ready for deployment on Vercel:

1. Push the repository to GitHub.
2. Import `II3boody/Portfolio-NEXT` in Vercel.
3. Keep the default Next.js framework preset and root directory.
4. Deploy. No environment variables are required.

## Contact

- GitHub: https://github.com/II3boody
- LinkedIn: https://www.linkedin.com/in/akm-7pvp
- Email: abdelrahmankhalidakm@gmail.com
- Previous Portfolio: https://ii3boody.github.io/portfolio/

## License

This project is open for learning and reference. Please customize the content and branding before publishing your own version.
