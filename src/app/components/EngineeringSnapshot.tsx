"use client";

import { contentData } from "../data/translations";
import { Server, Layout, Database, Network } from "lucide-react";
import { StaggerContainer, StaggerItem } from "./ScrollReveal";

interface EngineeringSnapshotProps {
  bahasa: boolean;
}

export default function EngineeringSnapshot({ bahasa }: EngineeringSnapshotProps) {
  const t = bahasa ? contentData.id.snapshot : contentData.en.snapshot;

  const items = [
    {
      title: t.backend,
      icon: Server,
      accent: "bg-sky-200",
      stack: ".NET (C#) · Laravel · Node.js · Express · REST APIs",
      description: bahasa
        ? "Arsitektur API skalabel, multi-tenancy, dan otentikasi aman."
        : "Scalable API architectures, multi-tenancy, and secure authentication.",
    },
    {
      title: t.frontend,
      icon: Layout,
      accent: "bg-yellow-200",
      stack: "Next.js · React · TypeScript · Tailwind · Zustand",
      description: bahasa
        ? "UI reaktif, server components, rendering cepat, dan ramah SEO."
        : "Reactive UIs, server components, fast rendering, and SEO-first ergonomics.",
    },
    {
      title: t.data,
      icon: Database,
      accent: "bg-emerald-200",
      stack: "PostgreSQL · MySQL · Redis · Prisma · Sequelize",
      description: bahasa
        ? "Skema relasional bersih, caching latensi rendah, dan ORM kuat."
        : "Clean relational schemas, low-latency caching, and robust ORMs.",
    },
    {
      title: t.systems,
      icon: Network,
      accent: "bg-purple-200",
      stack: "Socket.io · Multi-tenant SaaS · Monorepo",
      description: bahasa
        ? "Sinkronisasi data real-time dan sistem operasional bisnis."
        : "Real-time data synchronization and mission-critical business systems.",
    },
  ];

  return (
    <section className="py-12 bg-white border-b-2 border-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
          <div className="inline-flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-black" />
            <h2 className="text-xs font-mono uppercase tracking-widest font-black text-black">
              {t.title}
            </h2>
          </div>
          <span className="text-xs text-neutral-600 font-mono font-medium">
            {t.subtitle}
          </span>
        </div>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={idx}>
                <div className="rounded-xl p-5 bg-[#f4f0ea] border-2 border-black shadow-[4px_4px_0px_0px_#000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_0px_#000] transition-all flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`p-1.5 rounded-md border border-black ${item.accent} shadow-[1px_1px_0px_0px_#000]`}>
                        <Icon className="w-3.5 h-3.5 stroke-[2.5]" />
                      </span>
                      <span className="text-xs font-mono font-black uppercase tracking-wider text-black">
                        {item.title}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-black mb-3">
                      {item.stack}
                    </p>
                  </div>
                  <p className="text-xs text-neutral-700 font-medium leading-relaxed pt-3 border-t-2 border-black/10">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
