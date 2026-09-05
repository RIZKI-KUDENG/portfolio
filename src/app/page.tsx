"use client";

import { useState } from "react";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import EngineeringSnapshot from "./components/EngineeringSnapshot";
import NowSection from "./components/NowSection";
import ProjectsSection from "./components/ProjectSection";
import ExperienceSection from "./components/ExperienceSection";
import TechStackSection from "./components/TechStackSection";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function Home() {
  const [bahasa, setBahasa] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Brutalist Progress Bar Preloader */}
      <Preloader />

      {/* Navigation */}
      <Navbar bahasa={bahasa} setBahasa={setBahasa} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        <HeroSection bahasa={bahasa} />
        <EngineeringSnapshot bahasa={bahasa} />
        <NowSection bahasa={bahasa} />
        <ProjectsSection bahasa={bahasa} />
        <ExperienceSection bahasa={bahasa} />
        <TechStackSection bahasa={bahasa} />
        <AboutSection bahasa={bahasa} />
        <ContactSection bahasa={bahasa} />
      </main>

      {/* Semantic Footer */}
      <Footer bahasa={bahasa} />
    </div>
  );
}
