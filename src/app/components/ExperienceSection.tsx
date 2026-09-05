"use client";

import { experiencesData } from "../data/experience";
import { contentData } from "../data/translations";
import { Briefcase, Building2, MapPin } from "lucide-react";
import ScrollReveal, { StaggerContainer, StaggerItem } from "./ScrollReveal";

interface ExperienceSectionProps {
  bahasa: boolean;
}

export default function ExperienceSection({ bahasa }: ExperienceSectionProps) {
  const t = bahasa ? contentData.id.experience : contentData.en.experience;
  const lang = bahasa ? "id" : "en";

  return (
    <section id="experience" className="py-20 md:py-28 border-b-2 border-black bg-[#f4f0ea]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-12 md:mb-16">
          <ScrollReveal variant="sticker" className="inline-block mb-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-sky-300 border-2 border-black font-mono font-black text-xs uppercase shadow-[2px_2px_0px_0px_#000]">
              <Briefcase className="w-3.5 h-3.5 stroke-[2.5]" />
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

        {/* Experience Timeline Cards */}
        <StaggerContainer className="space-y-8 md:space-y-10" staggerDelay={0.12}>
          {experiencesData.map((item, idx) => (
            <StaggerItem key={item.id} variant={idx % 2 === 0 ? "left" : "right"}>
              <article
                className={`rounded-2xl border-3 border-black shadow-[6px_6px_0px_0px_#000] p-6 sm:p-8 md:p-10 transition-all ${
                  item.current
                    ? "bg-[#fffdf8] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[4px_4px_0px_0px_#000]"
                    : "bg-[#fbf9f5] opacity-95"
                }`}
              >
              {/* Card Header Strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono font-bold text-xs uppercase px-3 py-1 rounded-md bg-white border-2 border-black shadow-[2px_2px_0px_0px_#000]">
                    {item.period[lang]}
                  </span>

                  {item.current && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-mono font-black bg-emerald-300 text-black border-2 border-black shadow-[2px_2px_0px_0px_#000]">
                      <span className="w-2 h-2 rounded-full bg-emerald-700 animate-pulse" />
                      {t.currentBadge}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3 font-mono text-xs text-neutral-600 font-bold">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {item.location}
                  </span>
                  <span>•</span>
                  <span>{item.type[lang]}</span>
                </div>
              </div>

              {/* Role Title & Company */}
              <div className="mb-4">
                <h3 className="text-2xl sm:text-3xl font-black text-black tracking-tight">
                  {item.role[lang]}
                </h3>
                <div className="inline-flex items-center gap-2 font-mono text-sm font-bold text-neutral-800 mt-1">
                  <Building2 className="w-4 h-4 stroke-[2.5]" />
                  <span>{item.company}</span>
                </div>
              </div>

              {/* Summary Description */}
              <p className="text-neutral-800 text-sm sm:text-base leading-relaxed font-medium mb-6">
                {item.description[lang]}
              </p>

              {/* Deliverables / Highlights Container */}
              {item.highlights[lang] && item.highlights[lang].length > 0 && (
                <div className="mb-6 p-4 sm:p-5 rounded-xl bg-white border-2 border-black shadow-[3px_3px_0px_0px_#000]">
                  <h4 className="text-xs font-mono font-black uppercase tracking-wider text-black mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-yellow-400 border border-black" />
                    <span>{t.keyAchievements}</span>
                  </h4>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-900 font-mono font-medium">
                    {item.highlights[lang].map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="text-black font-black select-none shrink-0 mt-0.5">▶</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technologies Strip */}
              <div className="flex flex-wrap items-center gap-2 pt-4 border-t-2 border-black border-dashed">
                <span className="text-xs font-mono font-bold text-neutral-600 mr-1">
                  Stack:
                </span>
                {item.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs font-mono font-bold text-black bg-white border-2 border-black rounded-md shadow-[2px_2px_0px_0px_#000]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
