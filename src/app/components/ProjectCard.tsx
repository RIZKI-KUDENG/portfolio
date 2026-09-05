"use client";

import { Project } from "../data/projects";
import { ArrowUpRight, Github, ExternalLink, Cpu, Lock } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  bahasa: boolean;
  featured?: boolean;
}

export default function ProjectCard({ project, bahasa, featured = false }: ProjectCardProps) {
  const category = bahasa ? project.category.id : project.category.en;
  const description = bahasa ? project.desc.id : project.desc.en;
  const highlights = bahasa ? project.technicalHighlights.id : project.technicalHighlights.en;

  return (
    <article
      className={`group relative rounded-2xl bg-white border-3 border-black shadow-[6px_6px_0px_0px_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-[3px_3px_0px_0px_#000] transition-all p-6 md:p-8 flex flex-col justify-between ${
        featured ? "lg:col-span-2 bg-[#fffdfa]" : ""
      }`}
    >
      <div>
        {/* Header: Number Badge and Category */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-3">
            <span className="bg-black text-yellow-300 font-mono font-black text-lg px-2.5 py-0.5 rounded-md border-2 border-black shadow-[2px_2px_0px_0px_#000]">
              #{project.number}
            </span>
            <span className="bg-neutral-100 border-2 border-black font-mono font-bold text-xs uppercase px-3 py-1 rounded-md shadow-[2px_2px_0px_0px_#000]">
              {category}
            </span>
          </div>

          {project.featured && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-black bg-lime-300 text-black border-2 border-black shadow-[2px_2px_0px_0px_#000]">
              <Cpu className="w-3.5 h-3.5 stroke-[2.5]" />
              FEATURED ARCHITECTURE
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-2xl sm:text-3xl font-black text-black tracking-tight mb-3">
          {project.title}
        </h3>

        {/* Summary Description */}
        <p className="text-neutral-800 text-sm sm:text-base leading-relaxed mb-6 font-medium">
          {description}
        </p>

        {/* Technical Highlights / Case-Study Bullets */}
        {highlights && highlights.length > 0 && (
          <div className="mb-6 p-4 rounded-xl bg-[#f4f0ea] border-2 border-black shadow-[3px_3px_0px_0px_#000]">
            <h4 className="text-xs font-mono font-black uppercase tracking-wider text-black mb-3 flex items-center gap-2">
              <span className="w-2 h-2 bg-yellow-400 border border-black" />
              {bahasa ? "Sorotan Teknis & Arsitektur" : "Engineering Highlights"}
            </h4>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs text-neutral-900 font-mono font-semibold">
              {highlights.map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-black font-black select-none">▶</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Technology Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-xs font-mono font-bold text-black bg-white border-2 border-black rounded-md shadow-[2px_2px_0px_0px_#000] hover:bg-yellow-200 transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Action Links */}
      <div className="pt-5 border-t-2 border-black flex flex-wrap items-center gap-4 text-xs font-mono font-bold">
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="neo-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-yellow-300 hover:bg-yellow-400 text-black font-black"
          >
            <span>{bahasa ? "Buka Demo" : "Live Demo"}</span>
            <ExternalLink className="w-4 h-4 stroke-[2.5]" />
          </a>
        )}

        {project.repo && (
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="neo-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-neutral-100 text-black font-bold"
          >
            <Github className="w-4 h-4 stroke-[2.5]" />
            <span>{bahasa ? "Kode Sumber" : "Source Code"}</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
          </a>
        )}

        {!project.link && !project.repo && (
          <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-neutral-100 text-neutral-800 border-2 border-black font-mono font-bold text-xs shadow-[2px_2px_0px_0px_#000]">
            <Lock className="w-3.5 h-3.5 stroke-[2.5] text-neutral-600" />
            <span>{bahasa ? "Sistem Enterprise Internal (Repositori Privat)" : "Internal Enterprise System (Private)"}</span>
          </span>
        )}
      </div>
    </article>
  );
}
