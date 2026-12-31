import evangadiForumShot from "../assets/evangadi-forum.webp";
import chatgptCloneShot from "../assets/chatgpt-clone.webp";
import streamflexShot from "../assets/streamflex.webp";
import abeGarageShot from "../assets/abe-garage.webp";
import abeGarageWorkspaceShot from "../assets/abe-garage-workspace.webp";
import evangadiForumRagShot from "../assets/evangadi-forum-rag.webp";

export const projects = [
  {
    id: "abe-garage",
    featured: true,
    name: "Abe Garage",
    tags: [
      { label: "Flagship", tone: "violet" },
      { label: "Live on AWS", tone: "violet" },
      { label: "Security & deployment", tone: "pink" },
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
    role: "Backend and frontend developer on a 4-person team (Oct 2026 – present). I own the authentication and security layer: server-side sessions in an HMAC-signed HttpOnly cookie, scrypt hashing, role guards, CSRF origin check, MySQL-backed rate limiting, and aligned forgot-password response times for unknown and known emails (~153 ms each, to mitigate account enumeration). I built the frontend foundation and the auth, employees, settings, vehicle and technician My Jobs pages, plus the employees, settings and one-time install endpoints. I deploy and run it on AWS EC2; CI with 72 unit tests and an OpenAPI contract check runs on every pull request.",
    proof: [
      {
        label: "My pull requests",
        url: "https://github.com/abe-garage-team/abe-garage/pulls?q=is%3Apr+author%3Ahana-Berhe",
      },
      {
        label: "Contributors",
        url: "https://github.com/abe-garage-team/abe-garage/graphs/contributors",
      },
    ],
    stack: ["React", "Node.js", "Express", "MySQL", "AWS EC2", "Nginx"],
    image: abeGarageWorkspaceShot,
    imageAlt:
      "Abe Garage workshop: the Orders page as a technician, with customer, vehicle, ready-by date, total, payment and status for each order",
    imageCaption: "Workshop — orders list, technician view (demo data)",
    secondImage: abeGarageShot,
    secondImageAlt:
      "Abe Garage public site: landing page with the Check my car tracker",
    secondImageCaption: "Public site and customer tracker",
    liveUrl: "https://garage.hanadev.dev",
    repoUrl: "https://github.com/abe-garage-team/abe-garage",
  },
  {
    id: "evangadi-forum",
    featured: true,
    name: "Evangadi Forum",
    tags: [
      { label: "AI & RAG", tone: "violet" },
      { label: "Team lead · 8 people", tone: "pink" },
    ],
    description:
      "A developer Q&A forum where search understands meaning, an assistant answers only from the forum and your own PDFs, and every AI answer shows its sources.",
    features: [
      "Semantic search",
      "Ask your PDF (RAG)",
      "AI assistant with citations",
      "Answer Fit check",
      "Discussion rooms",
      "103 automated tests, CI on every PR",
    ],
    role: "Led the 8-person team across four milestones (Sep – Oct 2026) to live deployment: planned the work in Trello, merged 40 of my teammates' 46 merged pull requests and reviewed 41. Built the question feed, the Answer Fit assessment, the AI chat assistant (parallel search, privacy lock, citation check, rate limit) and discussion-room messaging; co-built the RAG Documents feature. After the course code review, hardened the deployment alone: constant-time login, HS256 pinning, expired-vs-invalid tokens, CORS allow-list, database TLS and a health route, each with tests and CI on every PR.",
    proof: [
      {
        label: "Teammates' PRs I merged",
        url: "https://github.com/hana-Berhe/EvangadiForum/pulls?q=is%3Apr+is%3Amerged+-author%3Ahana-Berhe",
      },
      {
        label: "PRs I reviewed",
        url: "https://github.com/hana-Berhe/EvangadiForum/pulls?q=is%3Apr+reviewed-by%3Ahana-Berhe+-author%3Ahana-Berhe",
      },
      {
        label: "Contributors",
        url: "https://github.com/hana-Berhe/EvangadiForum/graphs/contributors",
      },
    ],
    stack: ["React", "Node.js", "Express", "MySQL", "Gemini", "pdf-parse"],
    image: evangadiForumRagShot,
    imageAlt:
      "Evangadi Forum assistant answering 'what is Node' with numbered inline citations and ranked sources: a forum thread and an uploaded PDF",
    imageCaption:
      "Assistant answer grounded in a forum thread and an uploaded PDF — inline citations, ranked sources",
    secondImage: evangadiForumShot,
    secondImageAlt:
      "Evangadi Forum home: question feed with keyword and semantic search",
    secondImageCaption: "Home — feed, keyword and semantic search",

    liveUrl: "https://evangadi-forum-xi-jade.vercel.app",
    repoUrl: "https://github.com/hana-Berhe/EvangadiForum",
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
    role: "Started as a 7-person frontend team project; in this repository I built the backend alone: auth with Helmet and validation, My List and ratings in MySQL, and Gemini picks verified against TMDB with a non-AI fallback.",
    stack: ["React", "Redux Toolkit", "Express 5", "MySQL", "TMDB", "Gemini"],
    image: streamflexShot,
    imageAlt:
      "StreamFlex home screen: a featured title banner above a personalised Top picks for Hana row",
    liveUrl: "https://streamflix-five-delta.vercel.app",
    repoUrl: "https://github.com/hana-Berhe/streamflix",
  },
];
