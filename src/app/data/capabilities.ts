export interface CapabilityGroup {
  id: string;
  category: {
    en: string;
    id: string;
  };
  summary: {
    en: string;
    id: string;
  };
  skills: {
    name: string;
    level?: string;
    highlight?: boolean;
    icon?: string;
  }[];
}

export const capabilityGroups: CapabilityGroup[] = [
  {
    id: "backend",
    category: {
      en: "Backend & Systems",
      id: "Backend & Sistem",
    },
    summary: {
      en: "Scalable APIs, multi-tenant systems, transactional integrity, and real-time event distribution.",
      id: "API skalabel, sistem multi-tenant, integritas transaksi, dan distribusi event real-time.",
    },
    skills: [
      { name: "C#", highlight: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg" },
      { name: ".NET", highlight: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dot-net/dot-net-original.svg" },
      { name: "Node.js", highlight: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original-wordmark.svg" },
      { name: "Laravel", highlight: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg" },
      { name: "Express", highlight: false, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg" },
      { name: "PHP", highlight: false, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg" },
      { name: "Socket.io", highlight: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/socketio/socketio-original.svg" },
      { name: "REST APIs", highlight: true },
      { name: "Authentication / RBAC", highlight: false },
    ],
  },
  {
    id: "frontend",
    category: {
      en: "Frontend & Architecture",
      id: "Frontend & Arsitektur",
    },
    summary: {
      en: "Modern, type-safe web interfaces with server-side rendering, responsive ergonomics, and high Core Web Vitals.",
      id: "Antarmuka web modern bertipe ketat dengan SSR, ergonomi responsif, dan skor performa Core Web Vitals optimal.",
    },
    skills: [
      { name: "Next.js", highlight: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" },
      { name: "React", highlight: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
      { name: "TypeScript", highlight: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-plain.svg" },
      { name: "Tailwind CSS", highlight: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
      { name: "Vue.js", highlight: false, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg" },
      { name: "Zustand", highlight: false, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/zustand/zustand-plain.svg" },
      { name: "Redux", highlight: false, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redux/redux-original.svg" },
    ],
  },
  {
    id: "data-persistence",
    category: {
      en: "Data, ORM & Caching",
      id: "Database, ORM & Caching",
    },
    summary: {
      en: "Relational data modeling, query optimization, high-throughput in-memory caching, and migrations.",
      id: "Pemodelan data relasional, optimasi kueri, caching in-memory berkecepatan tinggi, dan migrasi terstruktur.",
    },
    skills: [
      { name: "PostgreSQL", highlight: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
      { name: "MySQL", highlight: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original-wordmark.svg" },
      { name: "Redis", highlight: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg" },
      { name: "Prisma ORM", highlight: true, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg" },
      { name: "Sequelize", highlight: false, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sequelize/sequelize-original.svg" },
    ],
  },
  {
    id: "tools",
    category: {
      en: "Developer Tools & Workflows",
      id: "Peralatan Developer & Alur Kerja",
    },
    summary: {
      en: "Modern developer tooling, automated testing, agentic pair programming, version control, and API diagnostics.",
      id: "Peralatan developer modern, otomasi testing, alur kerja agentic, version control, dan diagnostik API.",
    },
    skills: [
      { name: "Git & GitHub", highlight: true },
      { name: "Google Antigravity", highlight: true },
      { name: "OpenAI Codex", highlight: true },
      { name: "OpenCode", highlight: true },
      { name: "Postman", highlight: false, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg" },
      { name: "Monorepo Setup", highlight: true },
      { name: "SEO & Core Web Vitals", highlight: false },
      { name: "Framer Motion", highlight: false, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/framermotion/framermotion-original.svg" },
    ],
  },
];

// Snapshot list for quick glance section after Hero
export const engineeringSnapshot = {
  backend: ".NET (C#) · Laravel · Node.js · Express · REST APIs",
  frontend: "Next.js · React · TypeScript · Tailwind CSS · Zustand",
  data: "PostgreSQL · MySQL · Redis · Prisma · Sequelize",
  systems: "Real-time WebSockets · Multi-tenancy · SaaS Architecture",
};
