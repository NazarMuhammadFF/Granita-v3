"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrambleText from "./ScrambleText";

export default function Scene2() {
  const containerRef = useRef<HTMLElement>(null);
  const barsRef = useRef<(SVGRectElement | null)[]>([]);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    barsRef.current.forEach((bar, j) => {
      if (bar) {
        gsap.fromTo(bar, 
          { scaleY: 0, transformOrigin: "bottom" },
          {
            scaleY: 1,
            duration: 1.5,
            ease: "power3.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 60%",
            },
            delay: j * 0.2
          }
        );
      }
    });

    gsap.fromTo(cardsRef.current, 
      { opacity: 0, x: 50 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        stagger: 0.3,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 50%",
        }
      }
    );
  }, []);

  return (
    <section ref={containerRef} className="min-h-screen w-full py-32 px-6 md:px-12 lg:px-24 flex items-center relative z-10">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left: SVG Chart Visual */}
        <div className="relative w-full aspect-square max-w-md mx-auto flex flex-col items-center justify-center p-8 glass-panel">
           <ScrambleText as="h3" text="DATA PROJECTION" className="text-xs font-mono text-muted-ash absolute top-6 left-6 tracking-widest" />
           <svg viewBox="0 0 300 300" className="w-full h-full overflow-visible mt-8">
              <defs>
                <linearGradient id="barGradient" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="var(--color-obsidian)" />
                  <stop offset="100%" stopColor="var(--color-sage-green)" />
                </linearGradient>
                <linearGradient id="barGradient2" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="var(--color-obsidian)" />
                  <stop offset="100%" stopColor="var(--color-corporate-blue)" />
                </linearGradient>
              </defs>
              {/* Grid lines */}
              <line x1="0" y1="250" x2="300" y2="250" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
              <line x1="0" y1="150" x2="300" y2="150" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="5 5" />
              <line x1="0" y1="50" x2="300" y2="50" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="5 5" />

              {/* Bars */}
              <rect ref={el => { barsRef.current[0] = el }} x="40" y="50" width="50" height="200" fill="url(#barGradient)" rx="6" />
              <rect ref={el => { barsRef.current[1] = el }} x="130" y="120" width="50" height="130" fill="url(#barGradient2)" rx="6" />
              <rect ref={el => { barsRef.current[2] = el }} x="220" y="190" width="40" height="60" fill="var(--color-muted-ash)" opacity="0.3" rx="4" />
              
              {/* Labels */}
              <text x="65" y="270" textAnchor="middle" fill="var(--color-muted-ash)" fontSize="12" fontFamily="monospace">TIER 1</text>
              <text x="155" y="270" textAnchor="middle" fill="var(--color-muted-ash)" fontSize="12" fontFamily="monospace">TIER 2</text>
              <text x="240" y="270" textAnchor="middle" fill="var(--color-muted-ash)" fontSize="12" fontFamily="monospace">OTHER</text>
           </svg>
        </div>

        {/* Right: Glassmorphic Cards */}
        <div className="flex flex-col gap-6">
          <ScrambleText as="h2" text="THE DEMOGRAPHICS" className="text-4xl md:text-5xl font-bold tracking-tight text-gradient mb-4" />
          
          <div ref={el => { cardsRef.current[0] = el }} className="glass-card p-6 border-sage-green/30 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-sage-green" />
            <ScrambleText as="h3" text="TARGET UTAMA" className="text-sage-green font-mono text-xs tracking-widest mb-3 block" />
            <p className="text-crisp-white leading-relaxed text-sm md:text-base">
              Mahasiswa aktif (18–25 tahun), khususnya mahasiswa tingkat akhir yang rentan stres dan burnout akademik, atau mahasiswa baru yang sedang beradaptasi.
            </p>
          </div>

          <div ref={el => { cardsRef.current[1] = el }} className="glass-card p-6 border-corporate-blue/20 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-corporate-blue" />
            <ScrambleText as="h3" text="TARGET SEKUNDER" className="text-corporate-blue font-mono text-xs tracking-widest mb-3 block" />
            <p className="text-crisp-white leading-relaxed text-sm md:text-base">
              Fresh graduates dan siswa SMA tingkat akhir.
            </p>
          </div>

          <div ref={el => { cardsRef.current[2] = el }} className="glass-card p-6 border-white/5 opacity-80">
            <ScrambleText as="h3" text="ALASAN" className="text-muted-ash font-mono text-xs tracking-widest mb-3 block" />
            <p className="text-muted-ash leading-relaxed text-sm md:text-base">
              Sebagai kelompok rentan yang familier dengan video game dan latar kampus, mereka kritis membutuhkan pengetahuan praktis untuk bisa menolong teman sebayanya.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
