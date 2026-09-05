"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { contentData } from "../data/translations";
import { Menu, X, ArrowUpRight } from "lucide-react";

interface NavbarProps {
  bahasa: boolean;
  setBahasa: (val: boolean) => void;
}

export default function Navbar({ bahasa, setBahasa }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = bahasa ? contentData.id.nav : contentData.en.nav;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#now", label: t.now },
    { href: "#work", label: t.work },
    { href: "#experience", label: t.experience },
    { href: "#capabilities", label: t.capabilities },
    { href: "#about", label: t.about },
    { href: "#contact", label: t.contact },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-[#f4f0ea]/95 backdrop-blur-md border-b-2 border-black py-3 shadow-[0_4px_0_0_#000]"
          : "bg-[#f4f0ea] border-b-2 border-black py-4"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Brand / Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 group"
        >
          <div className="bg-yellow-300 border-2 border-black px-2.5 py-1 rounded-md shadow-[2px_2px_0px_0px_#000] group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:shadow-[1px_1px_0px_0px_#000] transition-all">
            <span className="font-mono font-black text-sm tracking-wider text-black">
              RK // DEV
            </span>
          </div>
          <span className="font-mono font-bold text-sm text-black hidden sm:inline-block">
            RIZKI KUDENG
          </span>
        </Link>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center gap-6 font-mono text-sm font-bold text-black">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-1 rounded-md hover:bg-black hover:text-yellow-300 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Action: Language Switcher + GitHub CTA */}
        <div className="hidden md:flex items-center gap-4">
          {/* Language Toggle */}
          <div className="flex items-center bg-white p-1 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] text-xs font-mono font-bold">
            <button
              onClick={() => setBahasa(false)}
              className={`px-2.5 py-1 rounded transition-all ${
                !bahasa
                  ? "bg-black text-yellow-300"
                  : "text-black hover:bg-slate-100"
              }`}
              aria-label="Switch to English"
            >
              EN
            </button>
            <button
              onClick={() => setBahasa(true)}
              className={`px-2.5 py-1 rounded transition-all ${
                bahasa
                  ? "bg-black text-yellow-300"
                  : "text-black hover:bg-slate-100"
              }`}
              aria-label="Ganti ke Bahasa Indonesia"
            >
              ID
            </button>
          </div>

          <a
            href="https://github.com/RIZKI-KUDENG"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono font-bold rounded-lg border-2 border-black bg-white hover:bg-yellow-300 text-black shadow-[2px_2px_0px_0px_#000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0px_0px_#000] transition-all"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center gap-3">
          {/* Mobile Language Toggle */}
          <div className="flex items-center bg-white p-0.5 rounded-md border-2 border-black text-xs font-mono font-bold shadow-[2px_2px_0px_0px_#000]">
            <button
              onClick={() => setBahasa(false)}
              className={`px-2 py-0.5 rounded ${
                !bahasa ? "bg-black text-yellow-300" : "text-black"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setBahasa(true)}
              className={`px-2 py-0.5 rounded ${
                bahasa ? "bg-black text-yellow-300" : "text-black"
              }`}
            >
              ID
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded-lg border-2 border-black bg-yellow-300 text-black shadow-[2px_2px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 stroke-[2.5]" /> : <Menu className="w-5 h-5 stroke-[2.5]" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#f4f0ea] border-b-2 border-black px-6 py-5 flex flex-col gap-3 shadow-[0_4px_0_0_#000]">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-mono font-bold text-black hover:bg-black hover:text-yellow-300 p-2 rounded-md transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://github.com/RIZKI-KUDENG"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex items-center justify-center gap-2 py-2.5 rounded-lg border-2 border-black bg-white hover:bg-yellow-300 text-sm font-mono font-bold text-black shadow-[2px_2px_0px_0px_#000]"
          >
            <span>GitHub Profile</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
          </a>
        </div>
      )}
    </header>
  );
}
