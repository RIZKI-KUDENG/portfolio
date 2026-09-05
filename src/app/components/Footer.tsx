"use client";

import { Calendar } from "lucide-react";
import { contentData } from "../data/translations";

interface FooterProps {
  bahasa: boolean;
}

export default function Footer({ bahasa }: FooterProps) {
  const t = bahasa ? contentData.id.footer : contentData.en.footer;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-10 bg-[#f4f0ea] border-t-2 border-black text-xs font-mono font-bold text-neutral-700">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-center md:text-left">
          <span className="w-2.5 h-2.5 bg-black shrink-0" />
          <span>
            © {currentYear} RIZKI KUDENG // {t.rights}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center md:justify-end gap-3">
          <div className="flex items-center gap-2 bg-[#fdfbf7] px-3 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] text-neutral-900">
            <Calendar className="w-3.5 h-3.5 text-neutral-700 shrink-0" />
            <span>{t.lastUpdated}</span>
          </div>

          <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping shrink-0" />
            <span className="text-black">{t.builtWith}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
