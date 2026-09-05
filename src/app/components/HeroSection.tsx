"use client";

import Image from "next/image";
import { contentData } from "../data/translations";
import { ArrowDown, ArrowUpRight, Terminal } from "lucide-react";

interface HeroSectionProps {
  bahasa: boolean;
}

export default function HeroSection({ bahasa }: HeroSectionProps) {
  const t = bahasa ? contentData.id.hero : contentData.en.hero;

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 border-b-2 border-black bg-[#f4f0ea]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Availability Sticker */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border-2 border-black bg-lime-300 text-black text-xs font-mono font-black mb-6 shadow-[3px_3px_0px_0px_#000] -rotate-1">
          <span className="w-2.5 h-2.5 rounded-full bg-black animate-pulse" />
          <span>{t.status}</span>
        </div>

        {/* Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-black font-black mb-3">
              <span className="bg-sky-300 border border-black px-2 py-0.5 rounded shadow-[1px_1px_0px_0px_#000] flex items-center gap-1">
                <Terminal className="w-3 h-3 stroke-[2.5]" />
                {t.eyebrow}
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-black leading-[1.05] mb-6">
              Full Stack <br />
              <span className="inline-block bg-yellow-300 border-2 border-black px-3 py-1 shadow-[4px_4px_0px_0px_#000] mt-1 rotate-[-0.5deg]">
                Developer.
              </span>
            </h1>

            <p className="text-base sm:text-xl text-neutral-800 leading-relaxed max-w-2xl mb-8 font-medium">
              {t.statement}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="neo-btn inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-yellow-300 hover:bg-yellow-400 text-black font-black text-sm"
              >
                <span>{t.viewWork}</span>
                <ArrowDown className="w-4 h-4 stroke-[2.5]" />
              </a>

              <a
                href="https://github.com/RIZKI-KUDENG"
                target="_blank"
                rel="noopener noreferrer"
                className="neo-btn inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-neutral-100 text-black font-bold text-sm"
              >
                <span>{t.github}</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </a>

              <a
                href="#contact"
                className="neo-btn inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-200 hover:bg-sky-300 text-black font-bold text-sm"
              >
                <span>{t.contactMe}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Neo Brutalist Photo Frame */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="relative w-64 sm:w-72 lg:w-full max-w-[300px]">
              {/* Outer Neo Brutalist Container */}
              <div className="relative rounded-2xl p-3 bg-white border-3 border-black shadow-[8px_8px_0px_0px_#000]">
                {/* Photo */}
                <div className="relative aspect-square w-full rounded-xl overflow-hidden border-2 border-black bg-yellow-100">
                  <Image
                    src="/IMG_7257.jpg"
                    alt="Rizki Kudeng"
                    fill
                    sizes="(max-width: 768px) 280px, 320px"
                    className="object-cover object-center contrast-105"
                    priority
                  />

                  {/* Corner Neo Stamp */}
                  <div className="absolute top-2 right-2 bg-yellow-300 border-2 border-black px-2 py-0.5 rounded font-mono font-black text-[10px] shadow-[2px_2px_0px_0px_#000] rotate-3">
                    ★ DEV_ID
                  </div>
                </div>

                {/* Card Bottom Stamp */}
                <div className="mt-3 px-1 flex items-center justify-between font-mono font-bold text-xs text-black">
                  <span className="bg-neutral-100 border border-black px-2 py-0.5 rounded shadow-[1px_1px_0px_0px_#000]">
                    RIZKI KUDENG
                  </span>
                  <span className="bg-lime-200 border border-black px-2 py-0.5 rounded shadow-[1px_1px_0px_0px_#000] text-[10px]">
                    ● ACTIVE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
