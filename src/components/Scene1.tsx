"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Scene1() {
  const ringRef = useRef<SVGSVGElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Rotating the massive glowing ring in 3D
    if (ringRef.current) {
      gsap.to(ringRef.current, {
        rotationX: 360,
        rotationY: 360,
        rotationZ: 360,
        duration: 25,
        repeat: -1,
        ease: "none",
      });
    }

    // Scroll Indicator animation
    if (scrollIndicatorRef.current) {
      gsap.fromTo(
        scrollIndicatorRef.current,
        { scaleY: 0, transformOrigin: "top" },
        { scaleY: 1, duration: 1.5, repeat: -1, yoyo: true, ease: "power2.inOut" }
      );
    }
    
    // Initial entrance animation
    const tl = gsap.timeline();
    tl.fromTo(".s1-eyebrow", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.5 })
      .fromTo(".s1-title", { opacity: 0, y: 30, filter: "blur(10px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1, ease: "power3.out" }, "-=0.4")
      .fromTo(".s1-subtitle", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.6")
      .fromTo(ringRef.current, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 2, ease: "power2.out" }, "-=1.5");

  }, []);

  return (
    <section ref={containerRef} className="relative w-screen h-screen flex flex-col items-center justify-center overflow-hidden">
      
      {/* Massive Glowing Ring (SVG) */}
      <div className="absolute inset-0 flex items-center justify-center -z-10 pointer-events-none opacity-50 perspective-[800px]">
        <svg 
          ref={ringRef}
          viewBox="0 0 400 400" 
          className="w-[80vw] h-[80vw] md:w-[60vw] md:h-[60vw] max-w-[800px] max-h-[800px] text-sage-green drop-shadow-[0_0_30px_rgba(132,165,157,0.5)]"
          style={{ transformStyle: "preserve-3d" }}
        >
          <circle cx="200" cy="200" r="180" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" opacity="0.4" />
          <circle cx="200" cy="200" r="150" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="100 20" />
          <circle cx="200" cy="200" r="120" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
        </svg>
      </div>

      <div className="z-10 flex flex-col items-center text-center px-6">
        <div className="s1-eyebrow font-mono text-xs md:text-sm text-sage-green tracking-[0.2em] mb-4">
          SYSTEM AUTHORIZED. EXECUTING PITCH.SYS...
        </div>
        
        <h1 className="s1-title text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter mb-4 text-gradient">
          THE PITCH
        </h1>
        
        <p className="s1-subtitle text-lg md:text-2xl text-muted-ash max-w-2xl font-light">
          Target Audience, Treatment, & Feasibility
        </p>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 flex flex-col items-center gap-4">
        <span className="text-[10px] tracking-widest text-muted-ash font-mono uppercase font-semibold">Scroll to Decode</span>
        <div className="w-[1px] h-16 bg-white/20">
          <div ref={scrollIndicatorRef} className="w-full h-full bg-sage-green" />
        </div>
      </div>
    </section>
  );
}
