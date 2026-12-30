import evangadiForumShot from "../assets/evangadi-forum.webp";
import chatgptCloneShot from "../assets/chatgpt-clone.webp";
import streamflexShot from "../assets/streamflex.webp";
import abeGarageShot from "../assets/abe-garage.webp";

export const projects = [
  {
    id: "abe-garage",
    featured: true,
    name: "Abe Garage",
    tags: [
      { label: "Flagship", tone: "violet" },
      { label: "Live on AWS", tone: "violet" },
      { label: "Team lead", tone: "pink" },
    ],
    description:
      "A garage management system for customers, vehicles, work orders and technician jobs — deployed end to end on AWS.",
    features: [
      "Server-side sessions",
      "Rate limiting",
      "One-time password reset",
      "Role-based access",
      "Technician job board",
      "45-endpoint REST API",
    ],
    role: "Team lead and backend developer on a 4-person team. Designed and built the authentication layer (scrypt, signed HttpOnly cookies, audit log) and the CI gate, then deployed it on a single EC2 instance with Nginx, pm2, MySQL and Let's Encrypt.",
    stack: ["React", "Node.js", "Express", "MySQL", "AWS EC2", "Nginx"],
    image: abeGarageShot,
    imageAlt:
      "Abe Garage home page: hero banner with the garage's services and a Check my car tracker",
    liveUrl: "https://garage.hanadev.dev",
    repoUrl: "https://github.com/abe-garage-team/abe-garage",
  },
  {
    id: "evangadi-forum",
    featured: true,
    name: "Evangadi Forum",
    tags: [
      { label: "AI & RAG", tone: "violet" },
      { label: "Team lead", tone: "pink" },
    ],
    description:
      "A developer Q&A forum where search understands meaning, an assistant answers only from the forum and your own PDFs, and every AI answer shows its sources.",
    features: [
      "Semantic search",
      "Ask your PDF (RAG)",
      "AI assistant with citations",
      "Answer Fit check",
      "Discussion rooms",
      "101 automated tests, CI on every PR",
    ],
    role: "Led the 8-member team across four milestones: Trello tasks, three check-ins a week, every pull request reviewed and merged. Built the project scaffolding, the Answer Fit assessment, the RAG Documents page, the AI chat service (parallel search, privacy lock, citation check, rate limit) and the discussion-room messaging API. After the course code review, hardened the deployment alone: split rate limiters, expired-vs-invalid token handling, CORS allow-list, database TLS, proxy-aware limits, with tests for each.",
    stack: ["React", "Node.js", "Express", "MySQL", "Gemini", "pdf-parse"],
    image: evangadiForumShot,
    imageAlt:
      "Evangadi Forum dashboard: a personal greeting, forum stats, and a discussion feed with keyword and semantic search",
    liveUrl: "https://evangadi-forum-xi-jade.vercel.app",
    repoUrl: "https://github.com/hana-Berhe/evangadi-forum-ai",
  },
  {
    id: "chatgpt-clone",
    name: "ChatGPT Clone",
    tags: [{ label: "Solo build", tone: "violet" }],
    description:
      "A ChatGPT-style assistant with accounts, private chat history and answers that stream in word by word over Server-Sent Events.",
    features: [
      "Streaming replies (SSE)",
      "Stop & save",
      "Auto chat titles",
      "Search, rename, delete chats",
      "Markdown & code copy",
      "URL per chat, light/dark",
    ],
    role: "Built end to end in two weeks: JWT auth, a streaming chat API, a self-creating MySQL schema with start-up config checks, and the React interface with keyboard shortcuts and a mobile layout.",
    stack: ["React", "Node.js", "Express 5", "MySQL", "Gemini"],
    image: chatgptCloneShot,
    imageAlt:
      "ChatGPT Clone home screen: chat history grouped by date in the sidebar and an Ask anything prompt",
    liveUrl: "https://gptclone-ko8o.onrender.com",
    repoUrl: "https://github.com/hana-Berhe/GPTclone",
  },
  {
    id: "streamflex",
    name: "StreamFlex",
    tags: [{ label: "Full stack", tone: "violet" }],
    description:
      "A Netflix-style app with accounts, a per-user My List, three-level ratings and AI movie picks that explain why.",
    features: [
      "Sign-up & login",
      "My List & ratings",
      "AI picks with reasons",
      "For You: ask in words",
      "Hover previews & trailers",
      "Browse by language, search",
    ],
    role: "Coordinated the original 7-person frontend team (shared repo, Trello, PR review), then built the backend alone: auth with Helmet and validation, My List and ratings in MySQL, and Gemini picks verified against TMDB with a non-AI fallback.",
    stack: ["React", "Redux Toolkit", "Express 5", "MySQL", "TMDB", "Gemini"],
    image: streamflexShot,
    imageAlt:
      "StreamFlex home screen: a featured title banner above a personalised Top picks for Hana row",
    liveUrl: "https://streamflix-five-delta.vercel.app",
    repoUrl: "https://github.com/hana-Berhe/streamflix",
  },
];
