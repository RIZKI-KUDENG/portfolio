export interface ExperienceItem {
  id: string;
  period: {
    en: string;
    id: string;
  };
  role: {
    en: string;
    id: string;
  };
  company: string;
  location: string;
  type: {
    en: string;
    id: string;
  };
  description: {
    en: string;
    id: string;
  };
  highlights: {
    en: string[];
    id: string[];
  };
  technologies: string[];
  current?: boolean;
}

export const experiencesData: ExperienceItem[] = [
  {
    id: "zona-kreatif",
    period: {
      en: "April 2026 — Present",
      id: "April 2026 — Sekarang",
    },
    role: {
      en: "Junior Software Engineer",
      id: "Junior Software Engineer",
    },
    company: "PT Zona Kreatif Indonesia",
    location: "Indonesia",
    type: {
      en: "Full-time",
      id: "Penuh Waktu",
    },
    description: {
      en: "Delivering end-to-end full stack development, query performance optimization, and mission-critical features for SIMOLI — an internal maritime port operations and PNBP billing platform.",
      id: "Menangani rekayasa full stack end-to-end, optimasi performa query, dan pengembangan fitur utama pada SIMOLI — sistem operasional monitoring pelabuhan dan penagihan PNBP.",
    },
    highlights: {
      en: [
        "End-to-end software delivery encompassing responsive Blade & Tailwind frontend interfaces, Laravel backend service architecture, and PostgreSQL relational modeling",
        "Integrated multi-channel payment gateway solutions (Finpay Virtual Account, Midtrans, Mandiri VA) with automated webhook settlement reconciliation",
        "Accelerated development velocity, refactoring cycles, and test generation using modern AI developer tools (OpenAI Codex, OpenCode, Google Antigravity)",
        "Resolved real-world N+1 database bottlenecks in scheduled sync jobs and operational data: refactored per-row query loops into pre-fetched batch reads (keyBy) and PostgreSQL bulk upserts — cutting 50+ iterative queries to exactly 1 batch select and 1 bulk write, verified via DB::listen assertions in Pest test suites",
      ],
      id: [
        "Pengembangan sistem end-to-end mencakup antarmuka responsif Blade & Tailwind, arsitektur service backend Laravel, dan pemodelan relasional PostgreSQL",
        "Mengintegrasikan gateway pembayaran multi-kanal (Finpay VA, Midtrans, Mandiri VA) dengan rekonsiliasi otomatis callback webhook",
        "Mempercepat siklus pengembangan, refaktorisasi kode, dan pembuatan pengujian otomatis memanfaatkan perkakas AI modern (OpenAI Codex, OpenCode, Google Antigravity)",
        "Mengeliminasi bottleneck N+1 query nyata pada scheduler sinkronisasi dan data operasional: merefaktorisasi loop kueri per-baris menjadi batch read (keyBy) dan bulk upsert PostgreSQL — memangkas 50+ kueri berulang menjadi tepat 1 batch select dan 1 bulk write, terverifikasi via assertion DB::listen pada pengujian Pest",
      ],
    },
    technologies: [
      "Laravel",
      "PHP 8.4",
      "PostgreSQL",
      "Tailwind CSS",
      "Redis",
      "Sanctum",
      "OpenAI Codex",
      "OpenCode",
      "Antigravity",
    ],
    current: true,
  },
  {
    id: "sales-marketing",
    period: {
      en: "5 Years (Prior to Tech)",
      id: "5 Tahun (Sebelum Transisi)",
    },
    role: {
      en: "Sales & Marketing Professional",
      id: "Profesional Sales & Marketing",
    },
    company: "Commercial & Business Operations",
    location: "Indonesia",
    type: {
      en: "Career Foundation",
      id: "Fondasi Karir",
    },
    description: {
      en: "Spent 5 years driving commercial outreach, stakeholder communication, and business operations before pivoting to full-time software engineering.",
      id: "Menjalani 5 tahun dalam operasional bisnis komersial, komunikasi pemangku kepentingan, dan strategi penjualan sebelum bertransisi penuh ke software engineering.",
    },
    highlights: {
      en: [
        "Direct experience with real-world business constraints, operational friction, and user workflows",
        "Brings business-first pragmatism to software architecture: prioritizing features that deliver measurable operational ROI over vanity complexity",
      ],
      id: [
        "Pengalaman langsung mengenai batasan bisnis riil, titik kendala operasional, dan alur kerja pengguna akhir",
        "Membawa pragmatisme berorientasi bisnis ke arsitektur software: memprioritaskan fitur yang memberi dampak ROI nyata di atas kompleksitas semu",
      ],
    },
    technologies: ["Business Acumen", "Client Relations", "Operations", "User Empathy"],
    current: false,
  },
];
