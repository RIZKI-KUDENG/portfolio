"use client";

import Image from "next/image";
import { capabilityGroups } from "../data/capabilities";
import { contentData } from "../data/translations";
import { Layers, CheckCircle2, Wrench } from "lucide-react";
import ScrollReveal, { StaggerContainer, StaggerItem } from "./ScrollReveal";

interface TechStackSectionProps {
  bahasa: boolean;
}

export default function TechStackSection({ bahasa }: TechStackSectionProps) {
  const t = bahasa ? contentData.id.capabilities : contentData.en.capabilities;

  const categoryThemes = [
    { bg: "bg-sky-200", badge: "bg-sky-100 hover:bg-sky-200" },
    { bg: "bg-yellow-200", badge: "bg-yellow-100 hover:bg-yellow-200" },
    { bg: "bg-emerald-200", badge: "bg-emerald-100 hover:bg-emerald-200" },
    { bg: "bg-purple-200", badge: "bg-purple-100 hover:bg-purple-200" },
  ];

  return (
    <section id="capabilities" className="py-20 md:py-28 border-b-2 border-black bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <ScrollReveal variant="sticker" className="inline-block mb-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-lime-300 border-2 border-black font-mono font-black text-xs uppercase shadow-[2px_2px_0px_0px_#000]">
              <Wrench className="w-3.5 h-3.5 stroke-[2.5]" />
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

        {/* 4-Category Capability Matrix (Stamp In) */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8" staggerDelay={0.1}>
          {capabilityGroups.map((group, groupIdx) => {
            const categoryName = bahasa ? group.category.id : group.category.en;
            const categorySummary = bahasa ? group.summary.id : group.summary.en;
            const theme = categoryThemes[groupIdx % categoryThemes.length];

            return (
              <StaggerItem key={group.id} variant="stamp">
                <div className="rounded-2xl bg-[#f4f0ea] border-3 border-black shadow-[6px_6px_0px_0px_#000] p-6 sm:p-7 flex flex-col justify-between hover:translate-x-1 hover:translate-y-1 hover:shadow-[3px_3px_0px_0px_#000] transition-all h-full">
                <div>
                  <div className="flex items-center gap-2.5 mb-3">
                    <span className={`p-1.5 rounded-lg border-2 border-black ${theme.bg} shadow-[2px_2px_0px_0px_#000]`}>
                      <Layers className="w-4 h-4 stroke-[2.5]" />
                    </span>
                    <h3 className="text-xl font-black text-black tracking-tight">
                      {categoryName}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-800 leading-relaxed mb-6 font-medium">
                    {categorySummary}
                  </p>
                </div>

                {/* Skills Chips */}
                <div className="flex flex-wrap gap-2.5 pt-5 border-t-2 border-black/15">
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border-2 border-black text-xs font-mono font-bold shadow-[2px_2px_0px_0px_#000] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0px_0px_#000] ${
                        skill.highlight ? "bg-white text-black" : theme.badge
                      }`}
                    >
                      {skill.icon ? (
                        <Image
                          src={skill.icon}
                          alt={skill.name}
                          width={16}
                          height={16}
                          className="w-4 h-4 object-contain"
                          unoptimized
                        />
                      ) : (
                        <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                      )}
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
