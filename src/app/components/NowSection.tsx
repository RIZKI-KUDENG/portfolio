"use client";

import { currentWorkData } from "../data/currentWork";
import { contentData } from "../data/translations";
import {
  Activity,
  Building2,
  Server,
  Database,
  ShieldCheck,
  Network,
  Gauge,
  ExternalLink,
  Briefcase,
  Terminal,
  Layers,
  Sparkles,
  Calendar,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";

interface NowSectionProps {
  bahasa: boolean;
}

export default function NowSection({ bahasa }: NowSectionProps) {
  const t = bahasa ? contentData.id.now : contentData.en.now;
  const lang = bahasa ? "id" : "en";
  const data = currentWorkData;

  const focusIcons: Record<string, typeof Server> = {
    "end-to-end": Layers,
    database: Database,
    "developer-tooling": Sparkles,
    security: ShieldCheck,
    api: Network,
    reliability: Gauge,
  };

  return (
    <section id="now" className="py-20 md:py-28 border-b-2 border-black bg-[#f4f0ea]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10 md:mb-14">
          <ScrollReveal variant="sticker" className="inline-block mb-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-300 border-2 border-black font-mono font-black text-xs uppercase shadow-[2px_2px_0px_0px_#000]">
              <Activity className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>{t.eyebrow}</span>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="up" delay={0.05}>
            <h2 className="text-3xl sm:text-5xl font-black text-black tracking-tight mb-4">
              {t.title}
            </h2>
            <p className="text-neutral-700 text-base sm:text-lg max-w-2xl leading-relaxed font-medium">
              {t.subtitle}
            </p>
          </ScrollReveal>
        </div>

        {/* Editorial Showcase Container (Weighty Stamp Reveal) */}
        <ScrollReveal variant="stamp" delay={0.1}>
          <div className="rounded-2xl bg-white border-3 border-black shadow-[6px_6px_0px_0px_#000] p-6 sm:p-10 flex flex-col gap-8">
            {/* Top Metadata Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b-2 border-black border-dashed">
            <div className="flex flex-wrap items-center gap-3">
              {/* Active Pulse Indicator */}
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-md bg-emerald-100 border-2 border-black font-mono font-black text-xs uppercase tracking-wider text-emerald-950 shadow-[2px_2px_0px_0px_#000]">
                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600"></span>
                </span>
                <span>{data.status[lang]}</span>
              </div>

              {/* Company Context */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-yellow-200 border-2 border-black font-mono font-bold text-xs text-black shadow-[2px_2px_0px_0px_#000]">
                <Building2 className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>{data.company}</span>
              </div>

              {/* Period Context */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white border-2 border-black font-mono font-bold text-xs text-black shadow-[2px_2px_0px_0px_#000]">
                <Calendar className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>{data.period[lang]}</span>
              </div>
            </div>

            {/* Role Title Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-black text-yellow-300 border-2 border-black font-mono font-black text-xs uppercase shadow-[2px_2px_0px_0px_#000]">
              <Briefcase className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>{data.role[lang]}</span>
            </div>
          </div>

          {/* Project Identity & Role Narrative */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: Project Branding and Narrative */}
            <div className="lg:col-span-8 flex flex-col gap-5">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-neutral-600 mb-2">
                  <Terminal className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>{data.systemType[lang]}</span>
                </div>
                <h3 className="text-3xl sm:text-4xl font-black text-black tracking-tight">
                  {data.projectName}
                </h3>
              </div>

              <p className="text-neutral-900 text-base sm:text-lg leading-relaxed font-medium">
                {data.summary[lang]}
              </p>

              {/* System Context Box */}
              <div className="p-4 sm:p-5 rounded-xl bg-[#fdfbf7] border-2 border-black shadow-[3px_3px_0px_0px_#000]">
                <h4 className="text-xs font-mono font-black uppercase tracking-wider text-black mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 bg-yellow-400 border border-black" />
                  <span>{t.systemOverview}</span>
                </h4>
                <p className="text-xs sm:text-sm text-neutral-800 leading-relaxed font-medium">
                  {data.systemContext[lang]}
                </p>
              </div>
            </div>

            {/* Right: Quick Context Card */}
            <div className="lg:col-span-4 rounded-xl bg-yellow-100 border-2 border-black p-5 shadow-[4px_4px_0px_0px_#000] flex flex-col gap-4">
              <h4 className="text-xs font-mono font-black uppercase tracking-wider text-black pb-2 border-b-2 border-black">
                {bahasa ? "Ringkasan Peran" : "Role Snapshot"}
              </h4>

              <div className="space-y-3 font-mono text-xs">
                <div>
                  <span className="text-neutral-600 block uppercase font-bold text-[11px] mb-0.5">
                    {t.companyLabel}
                  </span>
                  <span className="font-black text-black text-sm block">
                    {data.company}
                  </span>
                </div>

                <div>
                  <span className="text-neutral-600 block uppercase font-bold text-[11px] mb-0.5">
                    {t.roleLabel}
                  </span>
                  <span className="font-bold text-black block">
                    {data.role[lang]}
                  </span>
                </div>

                <div>
                  <span className="text-neutral-600 block uppercase font-bold text-[11px] mb-0.5">
                    {t.periodLabel}
                  </span>
                  <span className="font-bold text-black block">
                    {data.period[lang]}
                  </span>
                </div>

                <div>
                  <span className="text-neutral-600 block uppercase font-bold text-[11px] mb-0.5">
                    {t.scopeLabel}
                  </span>
                  <span className="font-bold text-black block">
                    {bahasa ? "Sistem Operasional Produksi (End-to-End)" : "Production Operational System (End-to-End)"}
                  </span>
                </div>

                <div>
                  <span className="text-neutral-600 block uppercase font-bold text-[11px] mb-0.5">
                    {bahasa ? "Perkakas Developer AI" : "AI Developer Tooling"}
                  </span>
                  <span className="font-bold text-black block">
                    Codex · OpenCode · Antigravity
                  </span>
                </div>
              </div>

              {data.systemUrl && (
                <div className="pt-3 border-t-2 border-black">
                  <a
                    href={data.systemUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neo-btn w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-yellow-300 text-black font-mono font-black text-xs transition-colors"
                  >
                    <span>{t.visitSystem}</span>
                    <ExternalLink className="w-3.5 h-3.5 stroke-[2.5]" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Middle: Engineering Focus Pillars */}
          <div className="pt-6 border-t-2 border-black border-dashed">
            <h4 className="text-xs font-mono font-black uppercase tracking-wider text-black mb-5 flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-black" />
              <span>{t.focusTitle}</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.focusAreas.map((area) => {
                const IconComponent = focusIcons[area.id] || Server;
                return (
                  <div
                    key={area.id}
                    className="rounded-xl p-4 sm:p-5 bg-[#faf8f5] border-2 border-black shadow-[3px_3px_0px_0px_#000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0px_0px_#000] transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-8 h-8 rounded-lg bg-white border-2 border-black shadow-[2px_2px_0px_0px_#000] flex items-center justify-center mb-3 text-black">
                        <IconComponent className="w-4 h-4 stroke-[2.5]" />
                      </div>
                      <h5 className="text-sm font-mono font-black text-black tracking-tight mb-2">
                        {area.title[lang]}
                      </h5>
                      <p className="text-xs text-neutral-700 leading-relaxed font-medium">
                        {area.description[lang]}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom: Relevant Technologies Strip */}
          <div className="pt-6 border-t-2 border-black flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-mono font-black uppercase tracking-wider text-black mr-1">
                {t.techTitle}:
              </span>
              {data.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-xs font-mono font-bold text-black bg-white border-2 border-black rounded-md shadow-[2px_2px_0px_0px_#000]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {data.systemUrl && (
              <a
                href={data.systemUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-black underline underline-offset-4 hover:text-neutral-600 transition-colors"
              >
                <span>simoli.pelabuhan.id</span>
                <ExternalLink className="w-3 h-3 stroke-[2.5]" />
              </a>
            )}
          </div>
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
