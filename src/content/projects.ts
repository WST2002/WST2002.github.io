import type { FeaturedProject, MiniProject } from "@/types/content";

/** Full-width, headline case studies. */
export const featuredProjects: FeaturedProject[] = [
  {
    id: "claude-code-skills",
    glyph: "C",
    title: "Claude Code Skills & Plugins — Open Source",
    role: "Creator · open source",
    url: "wst2002.github.io/claude-code-skills",
    brand: "Claude Code Skills",
    description:
      "31 free skills and 2 plugins that make AI coding agents reliable — code review, security audit, Figma design compare, QA test cases, and /fix-issue from ticket to tested pull request. Install with one command.",
    tags: ["Claude Code", "Node.js", "Agent Skills", "Hooks", "Open Source"],
    highlights: [
      "proof-of-done plugin blocks the agent from saying \"done\" until tests, lint and build pass — a shell parser catches failures hidden behind pipes.",
      "issue-to-pr plugin: /fix-issue takes a GitHub issue or Jira ticket to a failing test, a fix and a draft pull request.",
      "31 skills across code quality, QA, security, design and DevOps, each with a fixed method and output format.",
    ],
    link: { label: "Website", href: "https://wst2002.github.io/claude-code-skills/" },
    accent: { from: "#d97757", to: "#f2b38f" },
  },
  {
    id: "which-ai-to-use",
    glyph: "W",
    title: "which-ai-to-use — Switch AIs Without Losing Context",
    role: "Creator · open source",
    url: "npmjs.com/package/which-ai-to-use",
    brand: "which-ai-to-use",
    description:
      "A free CLI, VS Code extension and local dashboard for developers who use several AI coding tools. When Claude's limit runs out mid-task, it reads the chat, writes HANDOFF.md and hands the task to another AI, so nobody re-explains anything.",
    tags: ["Node.js", "CLI", "VS Code Extension", "Claude Code", "Open Source"],
    highlights: [
      "Handoff reads the Claude Code, Codex or Gemini CLI chat and writes a short HANDOFF.md the next AI reads first: task, latest requests, where it stopped, changed files.",
      "Checkup finds heavy files your AI keeps reading, one command makes every installed AI skip them, and a setup score out of 100 shows the result.",
      "Warns before Claude's 5-hour limit runs out at the current pace, and picks the best AI and model for each task.",
    ],
    link: { label: "npm", href: "https://www.npmjs.com/package/which-ai-to-use" },
    accent: { from: "#f59e0b", to: "#fb7185" },
  },
  {
    id: "proof-of-done-jira",
    glyph: "J",
    title: "Proof of Done for Jira — Done Only When the Tests Still Prove It",
    role: "Creator · Atlassian Codegeist 2026",
    url: "devpost.com/software/proof-of-done-for-jira",
    brand: "Proof of Done for Jira",
    description:
      "A free Atlassian Forge app. Before a Jira work item can move to Done, it reads the GitHub or Bitbucket pull requests behind it and blocks the move if a test was skipped, deleted or loosened to turn CI green.",
    tags: ["Atlassian Forge", "Jira", "Rovo", "MCP", "Bitbucket"],
    highlights: [
      "Shows the exact file, line and assertion before and after, plus a commit timeline that marks where CI turned green after a test was weakened.",
      "Rovo agent and MCP tools let people and AI agents ask \"is this really done?\" with Jira permissions applied; a Bitbucket merge check runs the same rules before merge.",
      "Benchmark of 414 diffs in many languages: all 233 test shortcuts caught, none of the 151 honest changes flagged; none of 160 real merged pull requests blocked.",
    ],
    link: { label: "Demo video", href: "https://youtu.be/teJteSrzxrQ" },
    accent: { from: "#2684ff", to: "#36b37e" },
  },
  {
    id: "primebook",
    glyph: "P",
    title: "Primebook — Marketing & Product Website",
    role: "Frontend Developer · built from scratch",
    url: "primebook.in",
    brand: "Primebook",
    description:
      "The complete marketing & product site for an Indian laptop brand — cinematic 3D product visuals, scroll-driven motion and a headless-CMS blog, fully responsive and performance-optimized.",
    tags: ["Next.js 16", "React 19", "Three.js · R3F", "GSAP", "Sanity CMS"],
    highlights: [
      "Interactive 3D hero with R3F + pre-rendered WebP frame sequences, driven by GSAP scroll timelines.",
      "High-conversion Bulk-Order page — looping coverflow carousel, animated stat panels & accordion KB.",
      "Pure-CSS ambient neon glow system (color-mix + radial gradients) — signature look, zero image weight.",
    ],
    link: { label: "Live site", href: "https://www.primebook.in/" },
    accent: { from: "#b6f23a", to: "#56e08a" },
  },
  {
    id: "primesecure",
    glyph: "S",
    title: "PrimeSecure — MDM Admin Console",
    role: "Sole Developer & Designer",
    url: "mdm.primebook.in",
    brand: "PrimeSecure",
    description:
      "A multi-tenant Mobile Device Management console for remotely managing, securing & monitoring fleets of Android devices — UI/UX, component library and architecture all self-built.",
    tags: ["React 19", "TypeScript", "Vite 7", "Tailwind v4", "AWS API GW"],
    highlights: [
      "Policy engine — app whitelisting, website filtering, wallpaper enforcement, remote uninstall.",
      "Client-side APK parsing + chunked uploads with MD5 integrity hashing & live XHR progress.",
      "13 feature-scoped React Context providers — scalable state with no external store. 3-tier RBAC.",
    ],
    link: { label: "Live console", href: "https://mdm.primebook.in/" },
    accent: { from: "#7c6cff", to: "#5b8cff" },
  },
  {
    id: "smartvission",
    glyph: "V",
    title: "SmartVission MDM — Enterprise Console",
    role: "Solo design + build",
    url: "svmdm.netlify.app",
    brand: "SmartVission",
    description:
      "An enterprise device-management console for provisioning, monitoring, locking & pushing apps to fleets of Android TV-Box devices through a modular, role-based dashboard.",
    tags: ["React 19", "TypeScript", "Vite", "React Router v7", "Context API"],
    highlights: [
      "JWT auth with silent token-refresh — Axios interceptors, retry-on-401 & protected routes.",
      "Device fleet — server-side paginated listing, live search/filters, remote lock/reboot/factory-reset.",
      "Resilient API layer with token-refresh queueing and typed responses end-to-end.",
    ],
    link: { label: "Live demo", href: "https://svmdm.netlify.app/" },
    accent: { from: "#25d3ee", to: "#2fd39a" },
  },
];

/** Compact, secondary projects. */
export const miniProjects: MiniProject[] = [
  {
    id: "vedic-puja",
    kicker: "01 — Web platform",
    title: "The Vedic Puja",
    description:
      "Online platform for puja bookings, astrology services & temple directories. JWT auth + RBAC, Spring Mail confirmations, deployed on GCP.",
    stack: ["Next.js", "Spring Boot", "JPA", "MySQL", "Material UI"],
  },
  {
    id: "3d-kiosk",
    kicker: "02 — Immersive 3D",
    title: "3D Web Kiosk",
    description:
      "An immersive 3D kiosk with raycasting for intuitive object interaction, dynamic camera controls and real-time animated environments.",
    stack: ["Three.js", "JavaScript", "HTML", "CSS"],
  },
  {
    id: "aijokercat",
    kicker: "03 — Web3 frontend",
    title: "AIJokerCat",
    description:
      "Responsive frontend for a meme-driven crypto project using React & Three.js particle systems for dynamic, cross-browser visuals.",
    stack: ["React", "Three.js", "HTML/CSS"],
  },
  {
    id: "food-for-the-poor",
    kicker: "04 — Forbes Top 50 charity",
    title: "Food For The Poor",
    description:
      "Custom pages for a Forbes Top-50 (2024) charity site. Managed 38+ plugins incl. WooCommerce & Stripe for secure donations.",
    stack: ["WordPress", "PHP", "WooCommerce", "jQuery UI"],
  },
];
