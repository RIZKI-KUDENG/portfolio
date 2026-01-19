"use client";
import SectionWrapper from "./SectionWrapper";

export default function AboutSection({ bahasa }: { bahasa: boolean }) {
  return (
    <SectionWrapper title={bahasa ? "Tentang Saya" : "About Me"}>
      {bahasa ? (
        <p className="text-lg md:mt-3 p-4 hover:drop-shadow-[0_0_15px_rgba(0,0,0)]">
          Saya adalah Fullstack Developer yang adaptif dengan kemampuan merancang
          platform SaaS yang skalabel dan aplikasi web modern. Latar belakang saya
          selama 5 tahun di bidang Sales & Marketing memungkinkan saya menjembatani
          solusi teknis dengan tujuan bisnis. Saya bersemangat menulis kode yang
          bersih, efisien, dan cepat menguasai teknologi baru untuk memecahkan
          masalah dunia nyata.
        </p>
      ) : (
        <p className="text-lg md:mt-3 p-4 hover:drop-shadow-[0_0_15px_rgba(0,0,0)]">
          I am an Adaptable Fullstack Developer capable of architecting scalable
          SaaS platforms and modern web applications. My background in Sales &
          Marketing (5 years) allows me to bridge the gap between technical
          solutions and business goals. I am passionate about writing clean,
          efficient code and quickly mastering new technologies to solve real-world
          problems.
        </p>
      )}
    </SectionWrapper>
  );
}