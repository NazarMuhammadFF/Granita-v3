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
        // Read the native dimensions to avoid scaling artifacts that cause "bouncing" below the baseline.
        const originalHeight = parseFloat(bar.getAttribute("height") || "0");
        const originalY = parseFloat(bar.getAttribute("y") || "250");

        gsap.fromTo(
          bar,
          { attr: { height: 0, y: 250 } }, // 250 is the baseline of the chart
          {
            attr: { height: originalHeight, y: originalY },
            duration: 1.5,
            ease: "power3.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 60%",
            },
            delay: j * 0.2,
          },
        );
      }
    });

    gsap.fromTo(
      cardsRef.current,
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
        },
      },
    );
  }, []);

  return (
    <section
      ref={containerRef}
      className="min-h-screen w-full py-32 px-6 md:px-12 lg:px-24 flex items-center relative z-10"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left: SVG Chart Visual */}
        <div className="relative w-full aspect-square max-w-md mx-auto flex flex-col items-center justify-center p-8 glass-panel transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(0,168,232,0.15)] group/chart">
          <ScrambleText
            as="h3"
            text="DATA PROJECTION"
            className="text-xs font-mono text-muted-ash absolute top-6 left-6 tracking-widest"
          />
          <svg
            viewBox="0 0 300 300"
            className="w-full h-full overflow-visible mt-8"
          >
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
            <line
              x1="0"
              y1="250"
              x2="300"
              y2="250"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="2"
            />
            <line
              x1="0"
              y1="150"
              x2="300"
              y2="150"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="1"
              strokeDasharray="5 5"
            />
            <line
              x1="0"
              y1="50"
              x2="300"
              y2="50"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="1"
              strokeDasharray="5 5"
            />

            {/* Bars */}
            <g className="group/bars">
              <rect
                ref={(el) => {
                  barsRef.current[0] = el;
                }}
                x="40"
                y="50"
                width="50"
                height="200"
                fill="url(#barGradient)"
                rx="6"
                className="cursor-pointer transition-all duration-300 ease-out hover:-translate-y-2 hover:brightness-125 hover:drop-shadow-[0_0_12px_rgba(132,165,157,0.5)] group-hover/bars:opacity-40 hover:opacity-100!"
              />
              <rect
                ref={(el) => {
                  barsRef.current[1] = el;
                }}
                x="130"
                y="120"
                width="50"
                height="130"
                fill="url(#barGradient2)"
                rx="6"
                className="cursor-pointer transition-all duration-300 ease-out hover:-translate-y-2 hover:brightness-125 hover:drop-shadow-[0_0_12px_rgba(0,168,232,0.5)] group-hover/bars:opacity-40 hover:opacity-100!"
              />
              <rect
                ref={(el) => {
                  barsRef.current[2] = el;
                }}
                x="220"
                y="190"
                width="40"
                height="60"
                fill="var(--color-muted-ash)"
                rx="4"
                className="cursor-pointer transition-all duration-300 ease-out opacity-30 hover:-translate-y-2 hover:brightness-125 hover:drop-shadow-[0_0_12px_rgba(255,255,255,0.3)] group-hover/bars:opacity-10 hover:opacity-100!"
              />
            </g>

            {/* Labels */}
            <text
              x="65"
              y="270"
              textAnchor="middle"
              fill="var(--color-muted-ash)"
              fontSize="12"
              fontFamily="monospace"
            >
              TIER 1
            </text>
            <text
              x="155"
              y="270"
              textAnchor="middle"
              fill="var(--color-muted-ash)"
              fontSize="12"
              fontFamily="monospace"
            >
              TIER 2
            </text>
            <text
              x="240"
              y="270"
              textAnchor="middle"
              fill="var(--color-muted-ash)"
              fontSize="12"
              fontFamily="monospace"
            >
              OTHER
            </text>
          </svg>
        </div>

        {/* Right: Glassmorphic Cards */}
        <div className="flex flex-col gap-6">
          <ScrambleText
            as="h2"
            text="THE DEMOGRAPHICS"
            className="text-4xl md:text-5xl font-bold tracking-tight text-gradient mb-4 transition-all duration-300 hover:tracking-wide hover:drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]"
          />

          <div
            ref={(el) => {
              cardsRef.current[0] = el;
            }}
            className="glass-card p-6 border-sage-green/30 relative overflow-hidden group transition-all duration-500 ease-out hover:-translate-y-2 hover:bg-white/10 hover:border-sage-green/60 hover:shadow-[0_0_20px_rgba(132,165,157,0.15)]"
          >
            <div className="absolute top-0 left-0 w-0 opacity-0 h-full bg-sage-green transition-all duration-500 group-hover:w-1.5 group-hover:opacity-100 group-hover:shadow-[0_0_10px_rgba(132,165,157,0.8)]" />
            <ScrambleText
              as="h3"
              text="TARGET UTAMA"
              className="text-sage-green font-mono text-xs tracking-widest mb-3 block"
            />
            <p className="text-muted-ash group-hover:text-white transition-colors duration-500 leading-relaxed text-sm md:text-base">
              Mahasiswa aktif (18–25 tahun), khususnya mahasiswa tingkat akhir
              yang rentan stres dan burnout akademik, atau mahasiswa baru yang
              sedang beradaptasi.
            </p>
          </div>

          <div
            ref={(el) => {
              cardsRef.current[1] = el;
            }}
            className="glass-card p-6 border-corporate-blue/20 relative overflow-hidden group transition-all duration-500 ease-out hover:-translate-y-2 hover:bg-white/10 hover:border-corporate-blue/60 hover:shadow-[0_0_20px_rgba(0,168,232,0.15)]"
          >
            <div className="absolute top-0 left-0 w-0 opacity-0 h-full bg-corporate-blue transition-all duration-500 group-hover:w-1.5 group-hover:opacity-100 group-hover:shadow-[0_0_10px_rgba(0,168,232,0.8)]" />
            <ScrambleText
              as="h3"
              text="TARGET SEKUNDER"
              className="text-corporate-blue font-mono text-xs tracking-widest mb-3 block"
            />
            <p className="text-muted-ash group-hover:text-white transition-colors duration-500 leading-relaxed text-sm md:text-base">
              Fresh graduates dan siswa SMA tingkat akhir.
            </p>
          </div>

          <div
            ref={(el) => {
              cardsRef.current[2] = el;
            }}
            className="glass-card p-6 border-white/5 opacity-80 relative overflow-hidden group transition-all duration-500 ease-out hover:opacity-100 hover:-translate-y-2 hover:bg-white/10 hover:border-white/30 hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]"
          >
            <div className="absolute top-0 left-0 w-0 opacity-0 h-full bg-white transition-all duration-500 group-hover:w-1.5 group-hover:opacity-100 group-hover:shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
            <ScrambleText
              as="h3"
              text="ALASAN"
              className="text-muted-ash font-mono text-xs tracking-widest mb-3 block"
            />
            <p className="text-muted-ash group-hover:text-white transition-colors duration-500 leading-relaxed text-sm md:text-base">
              Sebagai kelompok rentan yang familier dengan video game dan latar
              kampus, mereka kritis membutuhkan pengetahuan praktis untuk bisa
              menolong teman sebayanya.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
