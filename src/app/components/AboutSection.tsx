"use client";

import { contentData } from "../data/translations";
import { ShieldCheck, Target, Zap, UserCheck } from "lucide-react";
import ScrollReveal, { StaggerContainer, StaggerItem } from "./ScrollReveal";

interface AboutSectionProps {
  bahasa: boolean;
}

export default function AboutSection({ bahasa }: AboutSectionProps) {
  const t = bahasa ? contentData.id.about : contentData.en.about;

  const icons = [ShieldCheck, Target, Zap];
  const cardThemes = ["bg-yellow-100", "bg-sky-100", "bg-lime-100"];

  return (
    <section id="about" className="py-20 md:py-28 border-b-2 border-black bg-[#f4f0ea]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-12">
          <ScrollReveal variant="sticker" className="inline-block mb-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-purple-300 border-2 border-black font-mono font-black text-xs uppercase shadow-[2px_2px_0px_0px_#000]">
              <UserCheck className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>{t.eyebrow}</span>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="up" delay={0.05}>
            <h2 className="text-3xl sm:text-5xl font-black text-black tracking-tight max-w-3xl leading-tight">
              {t.title}
            </h2>
          </ScrollReveal>
        </div>

        {/* 2-Column Grid: Narrative and Philosophy Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left: Professional Narrative Card (Enters from Left) */}
          <ScrollReveal variant="left" className="lg:col-span-7">
            <div className="rounded-2xl bg-white border-3 border-black shadow-[6px_6px_0px_0px_#000] p-7 sm:p-8 space-y-5 text-neutral-900 text-base leading-relaxed font-medium">
              <p className="text-lg sm:text-xl font-bold text-black leading-snug">
                {t.p1}
              </p>
              <div className="p-4 rounded-xl bg-yellow-100 border-2 border-black shadow-[2px_2px_0px_0px_#000]">
                <p className="text-sm font-semibold text-black leading-relaxed">
                  💡 <span className="font-bold underline">{bahasa ? "Diferensiator Utama:" : "Key Differentiator:"}</span> {t.p2}
                </p>
              </div>
              <p className="text-sm sm:text-base">{t.p3}</p>
            </div>
          </ScrollReveal>

          {/* Right: Engineering Principles (Enters from Right) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <h3 className="text-xs font-mono font-black uppercase tracking-wider text-black mb-1">
              {t.engineeringFocusTitle}
            </h3>

            <StaggerContainer className="flex flex-col gap-4" staggerDelay={0.1}>
              {t.focusItems.map((item, idx) => {
                const Icon = icons[idx] || ShieldCheck;
                const theme = cardThemes[idx % cardThemes.length];
                return (
                  <StaggerItem key={idx} variant="right">
                    <div
                      className={`rounded-xl p-5 border-2 border-black ${theme} shadow-[4px_4px_0px_0px_#000] flex gap-4 items-start hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_0px_#000] transition-all`}
                    >
                      <div className="p-2 rounded-lg bg-white border-2 border-black text-black shrink-0 mt-0.5 shadow-[2px_2px_0px_0px_#000]">
                        <Icon className="w-4 h-4 stroke-[2.5]" />
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-black mb-1">
                          {item.title}
                        </h4>
                        <p className="text-xs text-neutral-800 font-medium leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}