"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrambleText from "./ScrambleText";

export default function Scene4() {
  const containerRef = useRef<HTMLElement>(null);
  const boxesRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (containerRef.current) {
      gsap.fromTo(
        boxesRef.current,
        { y: 100, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
          }
        }
      );
    }
  }, []);

  return (
    <section ref={containerRef} className="min-h-screen w-full py-32 px-6 flex flex-col items-center justify-center relative z-10">
      <div className="text-center mb-16">
        <ScrambleText as="h2" text="TECHNICAL FEASIBILITY" className="text-4xl md:text-5xl font-bold tracking-tight text-gradient mb-6" />
        <p className="text-muted-ash font-light text-lg">System Architecture & Scalability</p>
      </div>

      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-6 auto-rows-[250px]">
        
        {/* Box 1 (Engine) - Large span */}
        <div 
          ref={el => { boxesRef.current[0] = el }}
          className="glass-panel p-8 md:col-span-2 group hover:bg-white/5 transition-colors overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-sage-green/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-sage-green/20 transition-all duration-700" />
          <ScrambleText as="h3" text="CORE ENGINE: UNITY (C#)" className="text-2xl font-bold text-crisp-white mb-4" />
          <p className="text-muted-ash text-lg md:text-xl leading-relaxed max-w-3xl">
            Dioptimalkan untuk rendering 2.5D Top-Down Isometric dengan performa stabil di PC mahasiswa berspesifikasi menengah.
          </p>
          <div className="absolute bottom-6 right-8 opacity-20 group-hover:opacity-40 transition-opacity">
            <svg viewBox="0 0 24 24" className="w-24 h-24 text-sage-green fill-current">
              <rect x="2" y="2" width="20" height="20" rx="4" />
              <path d="M7 12h10M12 7v10" stroke="var(--color-obsidian)" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* Box 2 (Audio) */}
        <div 
          ref={el => { boxesRef.current[1] = el }}
          className="glass-panel p-8 group hover:bg-white/5 transition-colors relative overflow-hidden"
        >
          <ScrambleText as="h3" text="SPATIAL AUDIO" className="text-xl font-bold text-crisp-white mb-4 z-10 relative" />
          <p className="text-muted-ash leading-relaxed z-10 relative">
            Desain suara memegang peran krusial dalam menyampaikan the invisible horrors dari Alterworld.
          </p>
          {/* Audio Wave abstract SVG */}
          <svg viewBox="0 0 100 50" className="absolute bottom-6 left-8 w-32 h-16 opacity-30 group-hover:opacity-60 transition-opacity z-0">
             <path d="M0 25 Q 10 0, 20 25 T 40 25 T 60 25 T 80 25 T 100 25" fill="none" stroke="var(--color-corporate-blue)" strokeWidth="3" />
             <path d="M0 25 Q 15 50, 30 25 T 60 25 T 90 25 T 120 25" fill="none" stroke="var(--color-sage-green)" strokeWidth="2" opacity="0.6"/>
          </svg>
        </div>

        {/* Box 3 (Scalability) */}
        <div 
          ref={el => { boxesRef.current[2] = el }}
          className="glass-panel p-8 group hover:bg-white/5 transition-colors relative overflow-hidden"
        >
          <ScrambleText as="h3" text="POST-GEMASTIK ROADMAP" className="text-xl font-bold text-crisp-white mb-4 z-10 relative" />
          <p className="text-muted-ash leading-relaxed z-10 relative">
            Arsitektur kode dirancang modular untuk ekspansi fakultas tambahan dan potensi rilis komersial B2B (kampanye kesehatan mental Universitas).
          </p>
          {/* Branching abstract SVG */}
          <div className="absolute bottom-6 right-8 opacity-20 group-hover:opacity-40 transition-opacity z-0">
            <svg viewBox="0 0 50 50" className="w-16 h-16 fill-none stroke-corporate-blue" strokeWidth="2">
              <path d="M10 40 L10 10 L40 10" />
              <circle cx="10" cy="40" r="4" fill="currentColor" />
              <circle cx="10" cy="10" r="4" fill="currentColor" />
              <circle cx="40" cy="10" r="4" fill="currentColor" />
              <path d="M10 25 L30 25" />
              <circle cx="30" cy="25" r="3" fill="currentColor" />
            </svg>
          </div>
        </div>

      </div>
    </section>
  );
}
