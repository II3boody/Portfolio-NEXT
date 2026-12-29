// كل المحتوى هنا. عدّل هنا بس من غير ما تلمس الكومبوننتس.
export const site = {
  name: "Abdelrahman Khalid",
  role: "Junior Front-End Developer",
  tagline: "I build responsive, multilingual web apps with Next.js, React and TypeScript.",
  email: "abdelrahmankhalidakm@gmail.com",
  cv: "/Abdelrahman_Khalid_CV.pdf",
  github: "https://github.com/II3boody",
  linkedin: "https://www.linkedin.com/in/akm-7pvp",
  oldPortfolio: "https://ii3boody.github.io/portfolio/",
  oldPortfolioRepo: "https://github.com/II3boody/portfolio",
  about: [
    "I studied accounting at South Valley University, where I learned to care about precision. Then I taught myself to code and trained at the National Telecommunication Institute. Today I build responsive, bilingual interfaces with Next.js, React and TypeScript.",
    "I led the front-end team at the QuickGen hackathon, then rebuilt Quick-Gen as a full-stack platform with my own Node.js and Express backend. Angular and Vue come next: once you understand components, state and routing, a new framework is mostly new syntax.",
  ],
  stats: { projects: 12 },
};

export type Project = {
  title: string;
  summary: string;
  problem: string;
  built: string;
  challenge: string;
  stack: string[];
  bg: string;
  fg: string;
  accent: string;
  status?: string;
  partner?: string;
  live?: string;
  docs?: string;
  repo?: string;
  featured?: boolean;
};

// TODO: كمّل كلمة TODO بكلامك إنت. وراجع كل جملة وتأكد إنها حقيقية 100%.
export const projects: Project[] = [
  {
    title: "Moods Restaurant",
    summary: "A bilingual (Arabic/English) restaurant ordering platform with a storefront, customer accounts and an admin portal.",
    problem: "Restaurants need one place to show the menu, take orders and manage everything behind the scenes, in the languages their customers speak.",
    built: "I built the Next.js storefront and admin dashboard: reusable components, Arabic and English with RTL, and the client side of authentication, cart and orders through REST APIs. The FastAPI backend was generated with AI under my direction, and I integrated, tested and deployed it.",
    challenge: "TODO: e.g. making RTL and dark mode work across the whole UI, or connecting the frontend to the API.",
    stack: ["Next.js", "React", "TypeScript", "next-intl", "FastAPI (AI-assisted)"],
    bg: "#1a120c", fg: "#f1f1ee", accent: "#d98a4e",
    live: "https://moods-restaurant-xl4t.vercel.app/en",
    docs: "https://moods-restaurant.vercel.app/docs",
    repo: "https://github.com/II3boody/Moods-Restaurant",
    featured: true,
  },
  {
    title: "Quick-Gen",
    summary: "A bilingual (Arabic/English) AI learning platform with learning paths, courses, student accounts and an admin dashboard — rebuilt from the original static QuickGen site into a full-stack app.",
    problem: "The original QuickGen was a static site: no real accounts, no database, and content that could only change by editing code.",
    built: "I rebuilt it end to end: a Next.js and SCSS frontend with Arabic/English and RTL, and an Express API on Neon PostgreSQL with Cloudinary image uploads, Gmail contact emails, Google and GitHub OAuth sign-in, OTP password reset, Swagger API docs, and admin and student dashboards with notifications.",
    challenge: "Deploying the frontend and API as two separate Vercel projects and wiring everything between them: environment variables, CORS, OAuth callback URLs, and making Swagger work in a serverless environment.",
    stack: ["Next.js", "React", "TypeScript", "SCSS", "Express", "Neon PostgreSQL", "Cloudinary", "OAuth", "Swagger"],
    bg: "#0b0b1a", fg: "#f1f1ee", accent: "#8b7cf6",
    live: "https://quick-gen-gray.vercel.app",
    docs: "https://quick-gen.vercel.app/docs",
    repo: "https://github.com/II3boody/Quick-Gen",
    featured: true,
  },
  {
    title: "MTJR",
    summary: "An e-commerce shop I'm building with Ahmed Mansour, who writes the Node.js backend.",
    problem: "TODO: what the shop sells and who it's for.",
    built: "TODO: the parts of the storefront you build (product pages, cart, checkout, ...) and how you connect to Ahmed's API.",
    challenge: "TODO: e.g. working against a real API someone else builds, agreeing on the contract.",
    stack: ["Next.js", "Node.js backend by Ahmed Mansour"], // TODO: confirm the frontend stack
    bg: "#0d1713", fg: "#f1f1ee", accent: "#5fa383",
    status: "In progress",
    partner: "With Ahmed Mansour",
    repo: "https://github.com/EcommerceMTJR/MTJR",
  },
  {
    title: "Task Flow",
    summary: "A task management dashboard.",
    problem: "Keeping track of tasks without signing up for yet another heavy tool.",
    built: "Create, complete and delete tasks, with data saved in local storage and client-side routing.",
    challenge: "TODO",
    stack: ["React", "TypeScript", "Tailwind CSS", "React Router"],
    bg: "#12121b", fg: "#f1f1ee", accent: "#8f86d9",
    live: "https://ii3boody.github.io/Task-Flow/",
    repo: "https://github.com/II3boody/Task-Flow",
  },
  {
    title: "Mini Store",
    summary: "An e-commerce frontend with product listings, product pages and a cart.",
    problem: "Practicing a real shopping flow from browsing to checkout.",
    built: "Product listing and details pages, cart logic and routing, deployed on GitHub Pages.",
    challenge: "TODO",
    stack: ["React", "React Router", "Bootstrap"],
    bg: "#15150d", fg: "#f1f1ee", accent: "#c9b04f",
    live: "https://ii3boody.github.io/Mini-Store/",
    repo: "https://github.com/II3boody/Mini-Store",
  },
];

export const skills = [
  { group: "Build", items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js"] },
  { group: "Styling", items: ["Tailwind CSS", "Sass", "CSS Modules"] },
  { group: "Integration", items: ["REST APIs", "Axios", "i18n", "Git & GitHub", "Node.js", "Express", "PostgreSQL", "Cloudinary", "OAuth"] },
  { group: "Learning now", items: ["Angular", "Vue"] },
];

export const numbers = [
  { value: 12, label: "projects built and published" },
  { value: 2, label: "languages in the Moods interface, English and Arabic" },
  { value: 3, label: "user roles in Moods: customer, admin and super-admin" },
];
