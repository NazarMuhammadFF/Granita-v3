"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Scene4() {
  const containerRef = useRef<HTMLElement>(null);
  const boxesRef = useRef<(HTMLDivElement | null)[]>([]);
  const audioBarsRef = useRef<(SVGRectElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Bento Box Entrance Animation
    const ctx = gsap.context(() => {
      gsap.fromTo(
        boxesRef.current,
        { y: 100, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          stagger: 0.15,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
          },
        },
      );

      // Audio Visualizer Animation
      audioBarsRef.current.forEach((bar) => {
        if (!bar) return;
        gsap.to(bar, {
          scaleY: () => 0.2 + Math.random() * 0.8,
          duration: () => 0.3 + Math.random() * 0.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          transformOrigin: "bottom center",
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="min-h-screen w-full flex flex-col items-center justify-center py-24 px-6 md:px-20 relative"
    >
      <div className="text-center mb-12">
        <h2
          className="text-4xl md:text-5xl font-bold tracking-widest text-white mb-4"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          TECHNICAL FEASIBILITY
        </h2>
        <p className="text-sage-green font-mono text-sm md:text-base">
          System Architecture & Scalability
        </p>
      </div>

      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        {/* BOX 1: CORE ENGINE */}
        <div
          ref={(el) => {
            boxesRef.current[0] = el;
          }}
          className="relative overflow-hidden bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 group transition-all duration-500 hover:bg-white/10 hover:-translate-y-2 hover:border-white/30 md:col-span-2 min-h-75 flex flex-col justify-end"
        >
          {/* Visual Tech: 2.5D Isometric Grid / Wireframe */}
          <div className="absolute inset-0 z-0 flex items-center justify-center opacity-30 group-hover:opacity-60 transition-opacity duration-1000 overflow-hidden perspective-1000">
            <div className="w-64 h-64 border-2 border-white/20 grid grid-cols-4 grid-rows-4 rotate-x-60 rotate-z-45 animate-[spin_20s_linear_infinite]">
              {Array.from({ length: 16 }).map((_, i) => (
                <div
                  key={i}
                  className="border border-white/10 group-hover:border-sage-green/30 transition-colors duration-500"
                ></div>
              ))}
            </div>
            {/* Glowing core */}
            <div className="absolute w-24 h-24 bg-sage-green rounded-full blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity duration-500 animate-pulse"></div>
          </div>

          <div className="relative z-10 w-full md:w-3/4">
            <h3 className="text-white font-mono text-xl md:text-2xl font-bold mb-4 drop-shadow-[0_2px_10px_rgba(255,255,255,0.2)]">
              CORE ENGINE: UNITY (C#)
            </h3>
            <p className="text-gray-400 group-hover:text-gray-200 transition-colors duration-500 leading-relaxed">
              Dioptimalkan untuk rendering 2.5D Top-Down Isometric dengan
              performa stabil di PC mahasiswa berspesifikasi menengah.
            </p>
          </div>
        </div>

        {/* BOX 2: SPATIAL AUDIO */}
        <div
          ref={(el) => {
            boxesRef.current[1] = el;
          }}
          className="relative overflow-hidden bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 group transition-all duration-500 hover:bg-white/10 hover:-translate-y-2 hover:border-white/30 md:col-span-1 min-h-75 flex flex-col justify-end"
        >
          {/* Visual Tech: Audio Visualizer */}
          <div className="absolute top-8 right-8 z-0">
            <svg
              width="80"
              height="60"
              viewBox="0 0 80 60"
              className="overflow-visible"
            >
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <rect
                  key={i}
                  ref={(el) => {
                    audioBarsRef.current[i] = el;
                  }}
                  x={i * 12}
                  y="0"
                  width="6"
                  height="60"
                  rx="3"
                  fill="#00A8E8"
                  className="opacity-50 group-hover:opacity-100 group-hover:shadow-[0_0_15px_#00A8E8] transition-all duration-300"
                />
              ))}
            </svg>
            <div className="absolute inset-0 bg-corporate-blue blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
          </div>

          <div className="relative z-10">
            <h3 className="text-white font-mono text-xl md:text-2xl font-bold mb-4">
              SPATIAL AUDIO
            </h3>
            <p className="text-gray-400 group-hover:text-gray-200 transition-colors duration-500 leading-relaxed text-sm">
              Desain suara memegang peran krusial dalam menyampaikan the
              invisible horrors dari Alterworld.
            </p>
          </div>
        </div>

        {/* BOX 3: SCALABILITY & ROADMAP */}
        <div
          ref={(el) => {
            boxesRef.current[2] = el;
          }}
          className="relative overflow-hidden bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 group transition-all duration-500 hover:bg-white/10 hover:-translate-y-2 hover:border-white/30 md:col-span-3 min-h-62.5 flex flex-col justify-between"
        >
          <div className="relative z-10 max-w-2xl">
            <h3 className="text-sage-green font-mono text-xl md:text-2xl font-bold mb-4 drop-shadow-[0_2px_10px_rgba(132,165,157,0.3)]">
              POST-GEMASTIK ROADMAP
            </h3>
            <p className="text-gray-400 group-hover:text-gray-200 transition-colors duration-500 leading-relaxed">
              Arsitektur kode dirancang modular untuk ekspansi fakultas tambahan
              dan potensi rilis komersial B2B (kampanye kesehatan mental
              Universitas).
            </p>
          </div>

          {/* Visual Tech: Node Network / Timeline */}
          <div className="relative z-0 mt-8 w-full h-12 flex items-center">
            <svg width="100%" height="24" className="overflow-visible">
              {/* Background track */}
              <line
                x1="10"
                y1="12"
                x2="98%"
                y2="12"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="2"
                strokeDasharray="6 6"
              />

              {/* Animated glowing path on hover */}
              <line
                x1="10"
                y1="12"
                x2="98%"
                y2="12"
                stroke="#84A59D"
                strokeWidth="2"
                strokeDasharray="1000"
                strokeDashoffset="1000"
                className="group-hover:animate-[drawPath_3s_ease-in-out_infinite]"
                style={{ filter: "drop-shadow(0 0 8px rgba(132,165,157,0.8))" }}
              />

              {/* Nodes */}
              <circle
                cx="10%"
                cy="12"
                r="5"
                fill="#84A59D"
                className="group-hover:drop-shadow-[0_0_10px_#84A59D] transition-all duration-300"
              />
              <circle
                cx="50%"
                cy="12"
                r="5"
                fill="#00A8E8"
                className="group-hover:drop-shadow-[0_0_10px_#00A8E8] transition-all duration-300"
              />
              <circle
                cx="90%"
                cy="12"
                r="5"
                fill="white"
                className="group-hover:drop-shadow-[0_0_10px_white] transition-all duration-300"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Internal CSS for specific animations */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .perspective-1000 {
           perspective: 1000px;
        }
        .rotate-x-60 {
           transform: rotateX(60deg) rotateZ(45deg);
        }
        @keyframes drawPath {
           0% { stroke-dashoffset: 1000; }
           50% { stroke-dashoffset: 0; }
           100% { stroke-dashoffset: -1000; }
        }
      `,
        }}
      />
    </section>
  );
}
