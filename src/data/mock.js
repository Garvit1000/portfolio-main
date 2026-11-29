// Portfolio content. Facts here come from Garvit's résumé (Nov 2026), his GitHub
// repos and npm (download totals counted from api.npmjs.org on 2026-11-27).
// Project screenshots: 1200px-wide WebP/JPEG (cards render ~560px, so 2x for retina)
import animbits from '../assets/animbits.webp'
import nexus from '../assets/nexus.webp'
import cli from '../assets/cli.webp'
import motion from '../assets/motion.webp'
import palate from '../assets/palate.webp'
import avatar from '../assets/avatar.jpg'
import advranLogo from '../assets/logos/advran.png'
import founderFlowLogo from '../assets/logos/founderflow.jpg'
import dtodstintLogo from '../assets/logos/dtodstint-mark.png'

export const personalInfo = {
  name: "Garvit Joshi",
  title: "Full Stack Developer",
  email: "garvitjoshi543@gmail.com",
  avatar,
  github: "Garvit1000",
  bio: "I’m a full stack developer at Advran, building web products from the interface down to the ML models behind it. Always learning, always shipping.",
  location: "India",
  education: {
    school: "Engineering College Ajmer",
    degree: "Bachelor of Engineering",
    period: "2022 – 2026",
    place: "Ajmer, India",
  },
  techStack: [
    { name: "TypeScript", icon: "typescript" },
    { name: "React", icon: "react" },
    { name: "Next.js", icon: "nextjs" },
    { name: "Astro", icon: "astro" },
    { name: "Node.js", icon: "nodejs" },
    { name: "Python", icon: "python" },
    { name: "PostgreSQL", icon: "postgresql" },
    { name: "Tailwind CSS", icon: "tailwindcss" }
  ],
  skills: {
    Languages: ["JavaScript", "TypeScript", "Python", "C++"],
    Frontend: ["React", "React Native", "Astro", "Next.js", "Vite", "Tailwind CSS", "shadcn/ui", "TanStack Router", "Zustand"],
    Backend: ["Node.js", "Express"],
    Databases: ["PostgreSQL", "MongoDB", "Firebase", "Redis"],
    "ML / AI": ["PyTorch", "WavLM", "Model fine-tuning"],
  },
  achievements: [
    "Runner-up, HackCrux 2025 at LNMIIT.",
    "Contributed to an open-source hiring portal in GirlScript Summer of Code 2024.",
    "Built 25+ personal projects.",
  ],
};

export const projects = [
  {
    id: 9,
    title: "palate",
    tagline: "Design intelligence for coding agents",
    description: "Your coding agent gets a screen 80% of the way; palate does the last 20%. It plans each build from your rules and references, checks every state and detail against your taste, lets you point at what's wrong in the running app, and learns new rules from what you keep. Runs as an MCP server inside Claude Code, Codex, Cursor, Windsurf and Gemini CLI.",
    technologies: ["Node.js", "MCP", "Playwright", "CLI"],
    liveUrl: "https://palate.sh",
    githubUrl: null,
    npmUrl: "https://www.npmjs.com/package/@palate/cli",
    stat: { value: "New", label: "waitlist open" },
    image: palate,
    year: "2026",
    featured: true
  },
  {
    id: 8,
    title: "Nexus",
    tagline: "AI Linux assistant for the terminal",
    description: "A terminal-based Linux AI assistant with multi-model routing for chat, planning, command generation, web search, browser automation and persistent RAG memory. Self-healing command execution fails over across 5 LLM providers, behind AST validation, path allowlists, destructive-command heuristics, credential checks and confirmation gates. Rich/Typer interface with file analysis, package management and model switching.",
    technologies: ["Python", "AI/ML", "CLI"],
    liveUrl: "https://nexus-website.garvitjoshi543.workers.dev/",
    githubUrl: "https://github.com/Garvit1000/nexus",
    stat: { value: "5", label: "LLM providers with failover" },
    image: nexus,
    year: "2026",
    featured: true
  },
  {
    id: 2,
    title: "Motion Icons",
    tagline: "3,500+ animated icons for React",
    description: "Animated icons for React, where simplicity meets motion. Built on Lucide with 3,500+ icons and 15+ animation presets: entrance effects, interactive behaviours and reduced-motion support out of the box.",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://motion-icons.vercel.app",
    githubUrl: "https://github.com/Garvit1000/motion-icons",
    npmUrl: "https://www.npmjs.com/package/motion-icons-react",
    stat: { value: "14K+", label: "npm downloads" },
    image: motion,
    year: "2025",
    featured: true
  },
  {
    id: 1,
    title: "AnimBits",
    tagline: "50+ animated React components",
    description: "A production-ready React animation library with 50+ Framer Motion components in TypeScript: animated icons, buttons, cards, loaders and transitions, responsive and accessible. One-command installation through the shadcn CLI using a custom registry.",
    technologies: ["React", "TypeScript", "Framer Motion", "shadcn/ui"],
    liveUrl: "https://anim-bits.vercel.app",
    githubUrl: "https://github.com/Garvit1000/animbits",
    stat: { value: "50+", label: "components" },
    image: animbits,
    year: "2025",
    featured: true
  },
  {
    id: 5,
    title: "create-vite-shadcn-app",
    tagline: "Full-stack React scaffolding in one command",
    description: "A zero-config CLI that scaffolds full-stack React apps with Clerk authentication and PostgreSQL built in. Production-ready apps in seconds.",
    technologies: ["React", "PostgreSQL", "Tailwind CSS", "CLI"],
    liveUrl: "https://www.npmjs.com/package/create-vite-shadcn-app",
    githubUrl: "https://github.com/Garvit1000/create-vite-shadcn-app",
    npmUrl: "https://www.npmjs.com/package/create-vite-shadcn-app",
    stat: { value: "1.2K+", label: "npm downloads" },
    image: cli,
    year: "2025",
    featured: false
  },
];

export const experience = [
  {
    id: 3,
    company: "Advran Inc.",
    logo: advranLogo,
    position: "Full Stack Developer",
    period: "Jan 2026 - Present",
    location: "India",
    description: `- Built and shipped **20+ client websites** with Astro, Next.js, React and Vite, from CMS setup and contact forms to responsive layouts and performance.
- Fine-tuned **2 ML models**: one finds personal data (PII) in text, with about **90–93%** detection performance; the other spots AI-generated voices in real time.
- Put the PII model into production, in a **pipeline that screens chats and documents**.
- Connected the voice model to **live call audio**. In testing it caught **42 of 45** AI-generated calls and flagged **none of 12** real callers.
- Built a **product dashboard** and the **AI pipeline** behind it, from analysing media to planning edits and rendering the result.
- Led a product build **from the first plan onward**: prototypes, architecture, API design, marketing site, dashboard, model integration and testing.`
  },
  {
    id: 2,
    company: "Founder Flow",
    logo: founderFlowLogo,
    position: "Founding Web Developer Intern",
    period: "June 2025 - Sept 2025",
    location: "Remote",
    description: `- Built and launched the **company website**, including the landing page and onboarding for **Pitch OS**.
- Deployed the site and ran its **production infrastructure**, keeping it reliably up.
- Built an **admin panel** to track signups and engagement.
- Connected the **front end** to the **database** and **authentication**.
- Turned **Figma designs** into **pixel-perfect, responsive UI**, refining the UX with the design team.
- Led the first **development team**, set feature priorities and delivered the **MVP**.`
  },
  {
    id: 1,
    company: "Dtodstint Services Pvt Ltd",
    logo: dtodstintLogo,
    position: "Frontend Developer Intern",
    period: "Dec 2024 - March 2025",
    location: "Remote",
    description: `- Built **Add to Cart** for the client’s **e-commerce store**.
- Designed and built a **dynamic services page**.
- Built an **admin panel** so the client can manage their own services.
- Made the site **responsive** across devices and fixed **critical front-end bugs**.`
  },
];

export const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/Garvit1000",
    icon: "github"
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/garvit-joshi1",
    icon: "linkedin"
  },
  {
    name: "Twitter",
    url: "https://x.com/Garvit1000",
    icon: "twitter"
  }
];
