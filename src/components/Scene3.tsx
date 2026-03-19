"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrambleText from "./ScrambleText";

const NODES = [
  {
    title: "Agile Development",
    desc: "Game ini dikembangkan dengan Agile Development dan kerangka DPE (Design, Play, Experience).",
    shape: "triangle"
  },
  {
    title: "Design & Play",
    desc: "Pendekatan ini mengadaptasi teori psikologi menjadi mekanik permainan (Design), memfokuskan aksi pada interaksi dialog dan pemecahan puzzle (Play)...",
    shape: "circle"
  },
  {
    title: "The Experience",
    desc: "...guna menciptakan pengalaman yang menyadarkan pemain bahwa empati itu penting, namun setiap orang memiliki batasan beban emosionalnya masing-masing.",
    shape: "square"
  }
];

export default function Scene3() {
  const containerRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const nodesRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Animate the connecting line drawing downward
    if (lineRef.current) {
      gsap.fromTo(lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top center",
            end: "bottom center",
            scrub: true,
          }
        }
      );
    }

    // Parallax entrance for each node
    nodesRef.current.forEach((node, i) => {
      if (node) {
        gsap.fromTo(node,
          { opacity: 0, x: i % 2 === 0 ? -50 : 50, y: 50 },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: node,
              start: "top 80%",
            }
          }
        );
      }
    });
  }, []);

  const renderShape = (shape: string) => {
    switch (shape) {
      case "triangle":
        return (
          <svg viewBox="0 0 24 24" className="w-6 h-6 text-sage-green fill-current">
             <polygon points="12,2 22,20 2,20" />
          </svg>
        );
      case "circle":
        return (
          <svg viewBox="0 0 24 24" className="w-6 h-6 text-corporate-blue fill-current">
             <circle cx="12" cy="12" r="10" />
          </svg>
        );
      case "square":
        return (
          <svg viewBox="0 0 24 24" className="w-6 h-6 text-crisp-white fill-current opacity-80">
             <rect x="3" y="3" width="18" height="18" rx="2" />
          </svg>
        );
    }
  };

  return (
    <section ref={containerRef} className="min-h-screen w-full py-32 px-6 flex flex-col items-center relative z-10">
      <div className="text-center mb-24 max-w-3xl mx-auto">
        <ScrambleText as="h2" text="TREATMENT & DEVELOPMENT" className="text-4xl md:text-5xl font-bold tracking-tight text-gradient mb-6" />
        <p className="text-muted-ash font-light text-lg">
          The structural framework behind Grahita&apos;s creation execution protocol.
        </p>
      </div>

      <div className="relative w-full max-w-4xl mx-auto">
        {/* The Timeline Line container */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 md:-translate-x-1/2" />
        {/* The Animated SVG Line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] md:-translate-x-1/2 origin-top">
          <div ref={lineRef} className="w-full h-full bg-gradient-to-b from-sage-green to-corporate-blue shadow-[0_0_15px_rgba(132,165,157,0.8)] origin-top" />
        </div>

        <div className="flex flex-col gap-24 py-12">
          {NODES.map((node, i) => (
            <div 
              key={i} 
              ref={el => { nodesRef.current[i] = el }} 
              className={`relative flex flex-col md:flex-row items-center gap-8 ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`}
            >
              {/* Node Icon */}
              <div className="absolute left-4 md:left-1/2 w-10 h-10 -translate-x-1/2 rounded-full border border-white/20 bg-obsidian z-10 flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                {renderShape(node.shape)}
              </div>

              {/* Empty space for the other side */}
              <div className="hidden md:block md:w-1/2" />

              {/* Content Card */}
              <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${i % 2 === 0 ? "md:pr-12 text-left md:text-right" : "md:pl-12 text-left"}`}>
                <div className="glass-card p-8 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] transition-shadow duration-500">
                  <ScrambleText as="h3" text={node.title} className="text-xl font-bold text-crisp-white mb-4" />
                  <p className="text-muted-ash leading-relaxed">
                    {node.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
