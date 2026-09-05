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
    id: "penjualan-material-bangunan",
    number: "02",
    title: "Penjualan Material Bangunan",
    category: {
      en: "Multi-Tenant E-Commerce / Supply Chain & B2B Logistics",
      id: "E-Commerce Multi-Tenant / Rantai Pasok & Logistik B2B",
    },
    desc: {
      en: "Comprehensive B2B & B2C e-commerce platform for building materials, featuring multi-branch inventory tracking, quantity-based tiered wholesale pricing, and automated checkout.",
      id: "Platform e-commerce B2B & B2C terintegrasi untuk distribusi material bangunan, dilengkapi pelacakan stok multi-cabang, kalkulasi harga grosir bertingkat, dan sistem negosiasi transaksi.",
    },
    technicalHighlights: {
      en: [
        "Multi-branch inventory tracking with stock adjustments and complete audit trails",
        "Interactive B2B price negotiation workflow between business buyers and vendors",
        "Dynamic tiered wholesale pricing engine based on order volume and customer tier",
        "Automated invoice generation and payment reconciliation via Xendit payment gateway",
      ],
      id: [
        "Pelacakan stok inventaris multi-cabang dengan penyesuaian stok dan riwayat audit lengkap",
        "Alur kerja negosiasi harga B2B interaktif antara pembeli bisnis dan distributor",
        "Mesin kalkulasi harga grosir bertingkat berdasarkan kuantitas pesanan dan tipe akun",
        "Penerbitan invoice otomatis dan rekonsiliasi pembayaran instan via Xendit gateway",
      ],
    },
    tags: ["Laravel 12", "PHP 8.2+", "MySQL", "Tailwind CSS 4", "Xendit Gateway", "Service-Repository"],
    link: "https://material.zonakreatif.id",
    featured: true,
  },
];
