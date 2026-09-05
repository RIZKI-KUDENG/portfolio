export interface EngineeringFocusArea {
  id: string;
  title: {
    en: string;
    id: string;
  };
  description: {
    en: string;
    id: string;
  };
}

export interface CurrentWorkData {
  status: {
    en: string;
    id: string;
  };
  period: {
    en: string;
    id: string;
  };
  role: {
    en: string;
    id: string;
  };
  company: string;
  projectName: string;
  systemType: {
    en: string;
    id: string;
  };
  summary: {
    en: string;
    id: string;
  };
  systemContext: {
    en: string;
    id: string;
  };
  focusAreas: EngineeringFocusArea[];
  technologies: string[];
  systemUrl?: string;
}

export const currentWorkData: CurrentWorkData = {
  status: {
    en: "Currently Active",
    id: "Sedang Berjalan",
  },
  period: {
    en: "April 2026 — Present",
    id: "April 2026 — Sekarang",
  },
  role: {
    en: "Junior Software Engineer",
    id: "Junior Software Engineer",
  },
  company: "PT Zona Kreatif Indonesia",
  projectName: "SIMOLI",
  systemType: {
    en: "Internal Operational & Maritime Monitoring System",
    id: "Sistem Operasional & Monitoring Maritim Internal",
  },
  summary: {
    en: "Working as a Junior Software Engineer at PT Zona Kreatif Indonesia since April 2026, delivering end-to-end full stack development for SIMOLI — spanning responsive Blade/Bootstrap interfaces, Laravel backend services, PostgreSQL database optimizations, and external integrations.",
    id: "Bekerja sebagai Junior Software Engineer di PT Zona Kreatif Indonesia sejak April 2026, menangani rekayasa sistem end-to-end untuk SIMOLI — mulai dari antarmuka responsif Blade/Bootstrap, service backend Laravel, optimasi database PostgreSQL, hingga integrasi eksternal.",
  },
  systemContext: {
    en: "SIMOLI (Sistem Monitoring Laporan Internal) serves as an operational backbone for port authorities and maritime stakeholders, coordinating vessel clearance (PKK), movement orders (SPOG), and non-tax revenue (PNBP) billing.",
    id: "SIMOLI (Sistem Monitoring Laporan Internal) merupakan sistem operasional utama bagi otoritas pelabuhan dan pemangku kepentingan maritim, mengoordinasikan kliring kedatangan kapal (PKK), perintah olah gerak (SPOG), dan penagihan PNBP.",
  },
  focusAreas: [
    {
      id: "end-to-end",
      title: {
        en: "End-to-End Development",
        id: "Rekayasa Sistem End-to-End",
      },
      description: {
        en: "Building seamless full stack features from interactive frontend Blade views and Tailwind styling to robust Laravel business logic and service layers.",
        id: "Membangun fitur full stack utuh dari tampilan antarmuka interaktif Blade & Tailwind hingga logika bisnis dan lapisan service di Laravel.",
      },
    },
    {
      id: "database",
      title: {
        en: "Database & Data Handling",
        id: "Database & Integritas Data",
      },
      description: {
        en: "Structuring PostgreSQL schemas, relational queries, transaction consistency, and complex multi-table operational reports.",
        id: "Mengelola skema PostgreSQL, menyusun query relasional, konsistensi transaksi, dan laporan operasional multi-tabel.",
      },
    },
    {
      id: "developer-tooling",
      title: {
        en: "Modern AI & Developer Tooling",
        id: "Peralatan AI & Developer Modern",
      },
      description: {
        en: "Accelerating engineering velocity, refactoring cycles, and automated test coverage using modern AI tooling (OpenAI Codex, OpenCode, Google Antigravity).",
        id: "Mempercepat kecepatan pengembangan, siklus refaktorisasi, dan cakupan tes otomatis memanfaatkan perkakas AI modern (OpenAI Codex, OpenCode, Google Antigravity).",
      },
    },
    {
      id: "security",
      title: {
        en: "Authentication & Security",
        id: "Otentikasi & Keamanan",
      },
      description: {
        en: "Implementing secure session management, token-based authentication via Laravel Sanctum, and granular role-based access permissions.",
        id: "Menerapkan manajemen sesi yang aman, otentikasi berbasis token dengan Laravel Sanctum, serta hak akses berbasis peran.",
      },
    },
    {
      id: "api",
      title: {
        en: "API & Service Integration",
        id: "Integrasi API & Layanan",
      },
      description: {
        en: "Building RESTful internal endpoints and integrating multi-channel payment gateway flows with automated webhook callback reconciliation.",
        id: "Membangun endpoint RESTful internal dan menghubungkan alur gateway pembayaran multi-kanal dengan rekonsiliasi otomatis callback webhook.",
      },
    },
    {
      id: "reliability",
      title: {
        en: "Query Optimization & Reliability",
        id: "Keandalan & Optimasi Query",
      },
      description: {
        en: "Eliminating N+1 query patterns and memory bloat: converted loop queries into single batch reads and PostgreSQL bulk upserts (slashing 50+ queries to 1 select and 1 write), paired with chunkById(500) streaming for high-volume Inaportnet vessel data.",
        id: "Mengeliminasi pola N+1 query dan pemborosan memori: mengubah query per-baris menjadi single batch read dan bulk upsert PostgreSQL (memangkas 50+ kueri menjadi 1 select dan 1 write), dipadukan chunkById(500) untuk sinkronisasi data kapal Inaportnet skala besar.",
      },
    },
  ],
  technologies: [
    "Laravel",
    "PHP 8.4",
    "PostgreSQL",
    "Tailwind CSS",
    "Redis",
    "Laravel Sanctum",
    "OpenAI Codex",
    "OpenCode",
    "Antigravity",
  ],
  systemUrl: "https://simoli.pelabuhan.id",
};
