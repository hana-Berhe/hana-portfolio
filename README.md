# Hana Berhe — Portfolio

My personal portfolio as a full-stack developer, built with React and Vite.

**Live site:** https://hanadev.dev

## Featured projects

| Project | Description | Live |
| --- | --- | --- |
| **Abe Garage** | Garage management system with server-side sessions, rate limiting and role-based access, deployed end to end on AWS (React, Express, MySQL, Nginx, pm2) | [Open](https://garage.hanadev.dev) |
| **Evangadi Forum** | AI-powered Q&A forum with semantic search and PDF RAG (React, Express, MySQL, Gemini API) · [code](https://github.com/hana-Berhe/evangadi-forum-ai) | [Open](https://evangadi-forum-xi-jade.vercel.app) |
| **ChatGPT Clone** | AI chat app with saved conversations (React, Express, MySQL, Gemini API) | [Open](https://gptclone-ko8o.onrender.com) |
| **StreamFlex** | Movie streaming UI with login, My List, ratings and AI picks (React, Express, MySQL, TMDB) | [Open](https://streamflix-five-delta.vercel.app) |

## Tech stack

- React + Vite
- Tailwind CSS
- Lucide icons
- Deployed on Vercel

## Highlights

- Content is kept separate from layout: all text, links, skills and projects live in `src/data/`, so updates never touch the components.
- One reusable `ProjectCard` handles every project, including a wide "featured" layout.
- Lightweight 3D card and button effects in plain CSS, switched off for users who prefer reduced motion.
- Accessible: skip-to-content link, keyboard-friendly mobile menu, labelled icon buttons and readable color contrast.
- Fully responsive, from phones to wide screens.

## Project structure

```
src/
├── components/   # Layout and UI sections
├── data/         # Profile, skills, projects, experience
├── assets/       # Project screenshots
└── index.css     # Colors, fonts and effects
public/
└── resume/       # Résumé PDF
```

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Contact

- GitHub: [hana-Berhe](https://github.com/hana-Berhe)
- Email: hanagebc@gmail.com
- LinkedIn: [hana-berhe-dev-winnipeg](https://www.linkedin.com/in/hana-berhe-dev-winnipeg/)
- Live site: [hanadev.dev](https://hanadev.dev)
