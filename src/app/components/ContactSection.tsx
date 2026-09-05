"use client";

import { useState } from "react";
import { contentData } from "../data/translations";
import { socialLinks } from "../data/socials";
import { Mail, Copy, Check, ArrowUpRight, MessageSquareCode } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

interface ContactSectionProps {
  bahasa: boolean;
}

export default function ContactSection({ bahasa }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const t = bahasa ? contentData.id.contact : contentData.en.contact;

  const handleCopy = () => {
    navigator.clipboard.writeText("rizkiarya0611@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-20 md:py-28 border-b-2 border-black bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Main Neo Brutalist Billboard Box (Stamp Reveal) */}
        <ScrollReveal variant="stamp">
          <div className="rounded-3xl border-4 border-black bg-yellow-300 p-8 sm:p-14 text-center shadow-[10px_10px_0px_0px_#000]">
            {/* Eyebrow Sticker */}
            <ScrollReveal variant="sticker" className="inline-block mb-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border-2 border-black bg-white text-black text-xs font-mono font-black shadow-[2px_2px_0px_0px_#000]">
                <MessageSquareCode className="w-4 h-4 stroke-[2.5]" />
                <span>{t.eyebrow}</span>
              </div>
            </ScrollReveal>

          {/* Title & Description */}
          <h2 className="text-3xl sm:text-5xl font-black text-black tracking-tight mb-5 leading-tight">
            {t.title}
          </h2>
          <p className="text-neutral-900 text-base sm:text-lg max-w-xl mx-auto leading-relaxed mb-9 font-medium">
            {t.description}
          </p>

          {/* Primary Contact Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            {/* Direct Mail Button */}
            <a
              href="mailto:rizkiarya0611@gmail.com"
              className="neo-btn w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-black text-white hover:bg-neutral-900 font-black text-base"
            >
              <Mail className="w-5 h-5 stroke-[2.5]" />
              <span>{t.primaryCta}</span>
            </a>

            {/* Copy Email Button */}
            <button
              onClick={handleCopy}
              className="neo-btn w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-white text-black font-mono font-bold text-sm"
              aria-label="Copy email address"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600 stroke-[3]" />
                  <span className="text-emerald-700 font-black">{t.emailCopied}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-black stroke-[2.5]" />
                  <span>rizkiarya0611@gmail.com</span>
                </>
              )}
            </button>
          </div>

          {/* Professional Socials Section */}
          <div className="pt-8 border-t-2 border-black/30">
            <span className="text-xs font-mono font-black uppercase tracking-widest text-black mb-4 block">
              {t.socialsTitle}
            </span>

            <div className="flex flex-wrap items-center justify-center gap-3">
              {socialLinks
                .filter((s) => s.id !== "email")
                .map((s) => (
                  <a
                    key={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neo-btn inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-neutral-100 text-black text-xs font-mono font-bold"
                  >
                    <span>{s.label}</span>
                    <span className="text-neutral-500 text-[10px]">({s.handle})</span>
                    <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  </a>
                ))}
            </div>
          </div>
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
