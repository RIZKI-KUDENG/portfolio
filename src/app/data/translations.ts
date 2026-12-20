export interface Translations {
  nav: {
    now: string;
    work: string;
    experience: string;
    capabilities: string;
    about: string;
    contact: string;
  };
  now: {
    eyebrow: string;
    title: string;
    subtitle: string;
    activeStatus: string;
    periodLabel: string;
    focusTitle: string;
    techTitle: string;
    systemOverview: string;
    roleLabel: string;
    companyLabel: string;
    scopeLabel: string;
    visitSystem: string;
  };
  experience: {
    eyebrow: string;
    title: string;
    subtitle: string;
    currentBadge: string;
    keyAchievements: string;
  };
  hero: {
    eyebrow: string;
    name: string;
    role: string;
    statement: string;
    viewWork: string;
    github: string;
    contactMe: string;
    status: string;
  };
  snapshot: {
    title: string;
    subtitle: string;
    backend: string;
    frontend: string;
    data: string;
    systems: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    keyHighlights: string;
    livePreview: string;
    sourceCode: string;
    moreOnGithub: string;
  };
  capabilities: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  about: {
    eyebrow: string;
    title: string;
    p1: string;
    p2: string;
    p3: string;
    engineeringFocusTitle: string;
    focusItems: { title: string; desc: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    copyEmail: string;
    emailCopied: string;
    socialsTitle: string;
  };
  footer: {
    rights: string;
    builtWith: string;
    lastUpdated: string;
  };
}

export const contentData: { en: Translations; id: Translations } = {
  en: {
    nav: {
      now: "Now",
      work: "Selected Work",
      experience: "Experience",
      capabilities: "Capabilities",
      about: "About",
      contact: "Contact",
    },
    now: {
      eyebrow: "Now",
      title: "What I'm Working On Right Now",
      subtitle: "Active professional engineering role and ongoing production development.",
      activeStatus: "Currently Active",
      periodLabel: "Since",
      focusTitle: "Current Engineering Focus",
      techTitle: "Primary Technologies",
      systemOverview: "Professional Context",
      roleLabel: "Role",
      companyLabel: "Company",
      scopeLabel: "System Scope",
      visitSystem: "Visit Live System",
    },
    experience: {
      eyebrow: "Professional Track Record",
      title: "Work Experience",
      subtitle: "Hands-on engineering contributions in high-traffic production environments and foundational commercial experience.",
      currentBadge: "Present",
      keyAchievements: "Key Engineering Deliverables",
    },
    hero: {
      eyebrow: "Software Engineer / Full Stack Developer",
      name: "Rizki Kudeng",
      role: "Full Stack Developer",
      statement:
        "I build and maintain production web systems, from port operations and PNBP billing to HR recruitment, plus tools that connect AI agents to day-to-day work.",
      viewWork: "View Selected Work",
      github: "GitHub Profile",
      contactMe: "Get in Touch",
      status: "Available for engineering roles & select projects",
    },
    snapshot: {
      title: "Engineering Breadth",
      subtitle: "Core technical capabilities across the entire system lifecycle",
      backend: "Backend & APIs",
      frontend: "Frontend & UI",
      data: "Data & Caching",
      systems: "Systems & Architecture",
    },
    projects: {
      eyebrow: "Portfolio Case Studies",
      title: "Selected Work",
      subtitle: "Production software and architectures engineered to solve tangible operational problems.",
      keyHighlights: "Architectural & Technical Highlights",
      livePreview: "Live Preview",
      sourceCode: "Source Code",
      moreOnGithub: "Explore more repositories on GitHub",
    },
    capabilities: {
      eyebrow: "Technical Expertise",
      title: "Capabilities & Tooling",
      subtitle: "Practical engineering stack selected for maintainability, developer velocity, and runtime performance.",
    },
    about: {
      eyebrow: "Background & Philosophy",
      title: "Bridging Technical Precision and Business Reality",
      p1: "I am a Full Stack Developer based in Indonesia with a pragmatic approach to software development. I specialize in the modern TypeScript ecosystem (Next.js, React, Node.js) as well as robust backend platforms like .NET (C#) and Laravel (PHP).",
      p2: "Before transitioning into full-time software engineering, I spent 5 years in Sales & Marketing. This cross-functional experience allows me to understand software not just as syntax, but as a business asset: prioritizing customer user flows, optimizing operational costs, and building with scalable architecture from day one.",
      p3: "Whether architecting mission-critical port logistics and maritime billing systems, engineering multi-branch B2B commerce platforms, or optimizing relational database transactions, I focus on delivering predictable, high-value outcomes.",
      engineeringFocusTitle: "Core Engineering Principles",
      focusItems: [
        {
          title: "System Reliability First",
          desc: "Clean relational modeling, defensive error handling, and robust type safety over fragile shortcuts.",
        },
        {
          title: "Business-Driven Architecture",
          desc: "Engineering decisions anchored in actual operational requirements and quantifiable user outcomes.",
        },
        {
          title: "Performance & Usability",
          desc: "Responsive layouts, instant server-side renders, and sub-millisecond cache hits for optimal ergonomics.",
        },
      ],
    },
    contact: {
      eyebrow: "Direct Collaboration",
      title: "Let's Build Something Meaningful",
      description:
        "Have an upcoming project, engineering opportunity, or technical challenge worth discussing? Feel free to reach out directly via email or connect across professional platforms.",
      primaryCta: "Send an Email",
      copyEmail: "Copy Email",
      emailCopied: "Email copied to clipboard!",
      socialsTitle: "Professional Networks",
    },
    footer: {
      rights: "All rights reserved.",
      builtWith: "Engineered with Next.js 15, TypeScript & Tailwind CSS.",
      lastUpdated: "Last updated: December 20, 2026",
    },
  },
  id: {
    nav: {
      now: "Sekarang",
      work: "Proyek Pilihan",
      experience: "Pengalaman",
      capabilities: "Kapabilitas",
      about: "Tentang",
      contact: "Kontak",
    },
    now: {
      eyebrow: "Sedang Dikerjakan",
      title: "Yang Sedang Saya Kerjakan Saat Ini",
      subtitle: "Peran rekayasa perangkat lunak profesional aktif dan pengembangan sistem produksi yang sedang berjalan.",
      activeStatus: "Sedang Aktif",
      periodLabel: "Sejak",
      focusTitle: "Fokus Rekayasa Saat Ini",
      techTitle: "Teknologi Utama",
      systemOverview: "Konteks Profesional",
      roleLabel: "Peran",
      companyLabel: "Perusahaan",
      scopeLabel: "Cakupan Sistem",
      visitSystem: "Buka Sistem (Produksi)",
    },
    experience: {
      eyebrow: "Rekam Jejak Profesional",
      title: "Pengalaman Kerja",
      subtitle: "Kontribusi rekayasa perangkat lunak pada sistem produksi riil serta fondasi operasional komersial.",
      currentBadge: "Sekarang",
      keyAchievements: "Sorotan Kontribusi & Pencapaian",
    },
    hero: {
      eyebrow: "Software Engineer / Full Stack Developer",
      name: "Rizki Kudeng",
      role: "Full Stack Developer",
      statement:
        "Saya membangun dan merawat sistem web produksi, mulai dari operasional pelabuhan dan billing PNBP hingga rekrutmen HR, serta tool yang menghubungkan agen AI dengan pekerjaan sehari-hari.",
      viewWork: "Lihat Proyek Pilihan",
      github: "Profil GitHub",
      contactMe: "Hubungi Saya",
      status: "Terbuka untuk peluang engineering & proyek kolaborasi",
    },
    snapshot: {
      title: "Ringkasan Engineering",
      subtitle: "Kapabilitas teknis menyeluruh di seluruh siklus hidup pengembangan sistem",
      backend: "Backend & API",
      frontend: "Frontend & UI",
      data: "Database & Cache",
      systems: "Arsitektur & Sistem",
    },
    projects: {
      eyebrow: "Studi Kasus Portofolio",
      title: "Proyek Pilihan",
      subtitle: "Sistem dan arsitektur perangkat lunak yang dibangun untuk memecahkan masalah operasional nyata.",
      keyHighlights: "Sorotan Arsitektur & Teknis",
      livePreview: "Lihat Demo",
      sourceCode: "Kode Sumber",
      moreOnGithub: "Jelajahi repositori lainnya di GitHub",
    },
    capabilities: {
      eyebrow: "Keahlian Teknis",
      title: "Kapabilitas & Teknologi",
      subtitle: "Perangkat teknologi yang dipilih untuk kemudahan pemeliharaan, kecepatan pengembangan, dan performa tinggi.",
    },
    about: {
      eyebrow: "Latar Belakang & Filosofi",
      title: "Menghubungkan Presisi Teknis dengan Kebutuhan Bisnis",
      p1: "Saya adalah Full Stack Developer berbasis di Indonesia dengan pendekatan pragmatis dalam rekayasa perangkat lunak. Saya terspesialisasi di ekosistem modern TypeScript (Next.js, React, Node.js) serta platform backend andal seperti .NET (C#) dan Laravel (PHP).",
      p2: "Sebelum fokus penuh ke software engineering, saya memiliki pengalaman 5 tahun di bidang Sales & Marketing. Pengalaman lintas disiplin ini memberi saya cara pandang bahwa aplikasi bukan hanya sekadar baris kode, melainkan aset bisnis: mengutamakan alur kerja pengguna, efisiensi operasional, dan arsitektur yang tahan uji.",
      p3: "Mulai dari merancang platform logistik kepelabuhanan & penagihan maritim skala enterprise, membangun sistem e-commerce B2B/B2C multi-cabang, hingga mengoptimasi transaksi database relasional, fokus utama saya adalah menghadirkan solusi yang stabil dan terukur.",
      engineeringFocusTitle: "Prinsip Utama Engineering",
      focusItems: [
        {
          title: "Keandalan Sistem yang Utama",
          desc: "Pemodelan data relasional rapi, penanganan error defensif, dan pengetikan ketat (type safety) alih-alih jalan pintas yang rapuh.",
        },
        {
          title: "Arsitektur Berorientasi Bisnis",
          desc: "Keputusan teknis yang selalu berpijak pada kebutuhan operasional nyata dan dampak bagi pengguna.",
        },
        {
          title: "Performa & Ergonomi Pengguna",
          desc: "Tata letak responsif, render server-side kilat, dan cache sub-milidetik untuk pengalaman penggunaan optimal.",
        },
      ],
    },
    contact: {
      eyebrow: "Kolaborasi Langsung",
      title: "Mari Bangun Sesuatu yang Berdampak",
      description:
        "Memiliki proyek, peluang rekrutmen engineering, atau tantangan teknis yang ingin didiskusikan? Hubungi saya langsung melalui email atau terhubung di platform profesional.",
      primaryCta: "Kirim Email",
      copyEmail: "Salin Email",
      emailCopied: "Email berhasil disalin ke clipboard!",
      socialsTitle: "Jejaring Profesional",
    },
    footer: {
      rights: "Hak cipta dilindungi.",
      builtWith: "Dibangun dengan Next.js 15, TypeScript & Tailwind CSS.",
      lastUpdated: "Terakhir diperbarui: 20 Desember 2026",
    },
  },
};
