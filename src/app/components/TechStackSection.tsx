"use client";
import Image from "next/image";
import { LiquidGlass } from "@creativoma/liquid-glass";
import SectionWrapper from "./SectionWrapper";
import { techIcons } from "../data/techStack";

export default function TechStackSection({ bahasa }: { bahasa: boolean }) {
  return (
    <SectionWrapper title={bahasa ? "Teknologi" : "Tech Stack"}>
      <div className="p-2 flex justify-center">
        <LiquidGlass
          backdropBlur={2}
          tintColor="rgba(255, 255, 255, 0.3)"
          className="w-full max-w-4xl rounded-xl p-8 transition duration-300"
        >
          <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-4 sm:gap-6 place-items-center">
            {techIcons.map((tech) => (
              <div
                key={tech.name}
                className="group flex flex-col items-center gap-2"
              >
                <Image
                  src={tech.src}
                  alt={tech.name}
                  width={60}
                  height={60}
                  className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-lg transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(0,0,0,0.5)]"
                />
                <span className="text-xs opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 px-2 py-1 rounded-md bg-black/60 text-white">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </LiquidGlass>
      </div>
    </SectionWrapper>
  );
}
