export interface Project {
  id: string;
  number: string;
  title: string;
  category: {
    en: string;
    id: string;
  };
  desc: {
    en: string;
    id: string;
  };
  technicalHighlights: {
    en: string[];
    id: string[];
  };
  tags: string[];
  link?: string;
  repo?: string;
  featured?: boolean;
}

export const projectsData: Project[] = [
  {
    id: "simoli-v2",
    number: "01",
    title: "SIMOLI v2",
    category: {
      en: "Maritime & Port Logistics / Modular Monolith & CQRS",
      id: "Logistik Pelabuhan Maritim / Modular Monolith & CQRS",
    },
    desc: {
      en: "Mission-critical port operations and internal monitoring platform for high-traffic Indonesian ports, automating vessel arrival clearance (PKK), SPOG movement orders, and PNBP tariffs with multi-channel payment integrations.",
      id: "Platform operasional kepelabuhanan dan monitoring internal skala enterprise di pelabuhan tersibuk Indonesia, mengotomatisasi kliring kedatangan kapal (PKK), perintah olah gerak SPOG, dan billing PNBP terintegrasi payment gateway.",
    },
    technicalHighlights: {
      en: [
        "Modular Monolith architecture using tactical DDD and lightweight CQRS separation",
        "Automated maritime tariff engine (VTS, Rambu, Master Cable) with cascading penalty inheritance",
        "Multi-channel payment gateway (Finpay VA, Midtrans, Mandiri) with webhook reconciliation",
        "Inaportnet Ministry of Transportation B2B API integration & strict audit logging",
      ],
      id: [
        "Arsitektur Modular Monolith dengan tactical DDD dan pemisahan CQRS ringan",
        "Mesin kalkulasi tarif PNBP maritim otomatis (VTS, Rambu, Master Cable) & pewarisan denda berantai",
        "Integrasi multi-channel payment gateway (Finpay VA, Midtrans, Mandiri) & rekonsiliasi webhook",
        "Integrasi B2B API Inaportnet Kementerian Perhubungan & pencatatan audit log kepelabuhanan",
      ],
    },
    tags: ["Laravel 13", "PHP 8.4", "PostgreSQL", "DDD / CQRS", "Payment Gateway", "Tailwind CSS"],
    link: "https://simoli.pelabuhan.id",
    featured: true,
  },
  {
    id: "mantra",
    number: "02",
    title: "Mantra",
    category: {
      en: "HR & Recruitment Platform / Laravel Modular Backend",
      id: "Platform HR & Rekrutmen / Backend Modular Laravel",
    },
    desc: {
      en: "Live HR platform at PT Zona Kreatif Indonesia. I work on the recruitment module: vacancy setup, AI CV analysis for companies, the candidate DISC psychometric test, and interview invitation emails.",
      id: "Platform HR yang sudah live di PT Zona Kreatif Indonesia. Saya mengerjakan modul rekrutmen: pengaturan lowongan, analisis CV berbasis AI untuk perusahaan, tes psikometri DISC kandidat, dan email undangan interview.",
    },
    technicalHighlights: {
      en: [
        "Timed DISC test, one question per screen: answers saved per question, server-side timer, and scoring from stored answers",
        "Hardened the DISC page: no-store caching and back/forward cache reload, a performance.now() countdown, and an idempotent start that blocks double submits",
        "Closed an access-control gap: a DISC test can only be opened and submitted by the candidate who owns the application",
        "Per-company CV analyzer quota with Idempotency-Key and atomic cache locks, so a retried request is never charged twice",
      ],
      id: [
        "Tes DISC berbatas waktu dengan satu soal per layar: jawaban disimpan per soal, timer di sisi server, dan skor dihitung dari jawaban tersimpan",
        "Mengamankan halaman DISC: cache no-store dan reload dari back/forward cache, hitung mundur berbasis performance.now(), serta start idempoten yang mencegah klik ganda",
        "Menutup celah hak akses: tes DISC hanya bisa dibuka dan dikirim oleh kandidat pemilik lamaran",
        "Kuota CV analyzer per perusahaan dengan Idempotency-Key dan atomic lock cache, sehingga permintaan yang diulang tidak memotong kuota dua kali",
      ],
    },
    tags: ["Laravel 11", "PHP 8.2+", "MySQL", "Redis", "Livewire", "n8n", "PHPUnit"],
    link: "https://mantrahr.id",
    featured: true,
  },
  {
    id: "wa-agent",
    number: "03",
    title: "wa-agent",
    category: {
      en: "Personal Project / Automation & AI Agent Tooling",
      id: "Proyek Pribadi / Otomasi & Tooling Agen AI",
    },
    desc: {
      en: "Agent for work WhatsApp groups. It runs WhatsApp Web in headless Chromium, records text from allowlisted groups, answers helpdesk questions from a knowledge base, and exposes the data to AI agents through an MCP server.",
      id: "Agen untuk grup WhatsApp kerja. Menjalankan WhatsApp Web di Chromium headless, merekam teks dari grup yang diizinkan, menjawab pertanyaan helpdesk dari basis pengetahuan, dan membuka datanya ke agen AI lewat MCP server.",
    },
    technicalHighlights: {
      en: [
        "Playwright + MutationObserver collector that opens a group as soon as an unread badge appears, plus periodic sweeps",
        "SQLite storage with deduplication, retention with secure_delete, and filters that drop stickers, system messages, and small talk",
        "MCP server (stdio and HTTP): agents read messages and propose replies, and every outgoing message needs explicit approval",
        "Auto-reply from helpdesk notes in Google Sheets, using hybrid BM25 (FTS5) and static-embedding search, with optional Claude API summaries",
      ],
      id: [
        "Collector Playwright + MutationObserver yang membuka grup begitu badge belum dibaca muncul, ditambah putaran berkala",
        "Penyimpanan SQLite dengan deduplikasi, retensi dengan secure_delete, dan filter yang membuang stiker, pesan sistem, dan basa-basi",
        "MCP server (stdio dan HTTP): agen membaca pesan dan mengusulkan balasan, dan setiap pesan keluar wajib disetujui",
        "Balasan otomatis dari catatan helpdesk di Google Sheets, memakai pencarian hybrid BM25 (FTS5) dan embedding statis, dengan ringkasan Claude API opsional",
      ],
    },
    tags: ["Python 3.11", "Playwright", "SQLite", "MCP", "Claude API", "systemd"],
    repo: "https://github.com/RIZKI-KUDENG/wa-agent",
  },
];
