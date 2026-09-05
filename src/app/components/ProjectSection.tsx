"use client";

import { projectsData } from "../data/projects";
import { contentData } from "../data/translations";
import ProjectCard from "./ProjectCard";
import { ArrowUpRight, Github, FolderGit2 } from "lucide-react";

interface ProjectsSectionProps {
  bahasa: boolean;
}

export default function ProjectsSection({ bahasa }: ProjectsSectionProps) {
  const t = bahasa ? contentData.id.projects : contentData.en.projects;

  return (
    <section id="work" className="py-20 md:py-28 border-b-2 border-black bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-yellow-300 border-2 border-black font-mono font-black text-xs uppercase mb-3 shadow-[2px_2px_0px_0px_#000]">
            <FolderGit2 className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>{t.eyebrow}</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-black tracking-tight mb-4">
            {t.title}
          </h2>
          <p className="text-neutral-700 text-base sm:text-lg max-w-2xl leading-relaxed font-medium">
            {t.subtitle}
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
          {projectsData.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              bahasa={bahasa}
              featured={project.featured}
            />
          ))}
        </div>

        {/* GitHub Explorer Neo Brutalist Banner */}
        <div className="mt-14 text-center">
          <a
            href="https://github.com/RIZKI-KUDENG"
            target="_blank"
            rel="noopener noreferrer"
            className="neo-btn inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white hover:bg-yellow-300 text-black font-mono font-bold text-sm"
          >
            <Github className="w-5 h-5 stroke-[2.5]" />
            <span>{t.moreOnGithub}</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
          </a>
        </div>
      </div>
    </section>
  );
}