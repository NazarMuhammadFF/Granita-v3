"use client";

import React, { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import Link from "next/link";

export default function Scene5() {
  const [isWiped, setIsWiped] = useState(false);
  const wipeTimeline = useRef<gsap.core.Timeline | null>(null);
  const containerRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const ctx = useRef<gsap.Context | null>(null);

  useEffect(() => {
    ctx.current = gsap.context(() => {}, containerRef);
    return () => ctx.current?.revert();
  }, []);

  const triggerWipe = () => {
    if (wipeTimeline.current) return; // Prevent double-clicks

    if (ctx.current) {
      ctx.current.add(() => {
        wipeTimeline.current = gsap.timeline({
          onComplete: () => {
            setIsWiped(true);
            // Langsung navigasi ke URL di tab saat ini setelah animasi selesai
            window.location.href = "https://grahita-v1.vercel.app/";
          },
        });

        // 1. Flash: instantly white, opacity 1
        wipeTimeline.current.set(overlayRef.current, {
          backgroundColor: "#ffffff",
          opacity: 1,
          scaleY: 1,
          scaleX: 1,
        });

        // 2. Collapse Y: flatten into horizontal line over 0.3s
        wipeTimeline.current.to(overlayRef.current, {
          scaleY: 0.005,
          duration: 0.3,
          ease: "power2.inOut",
        });

        // 3. Collapse X: shrink into dot over 0.2s
        wipeTimeline.current.to(overlayRef.current, {
          scaleX: 0,
          duration: 0.2,
          ease: "power2.in",
        });
      });
    }
  };

  return (
    <section
      ref={containerRef}
      className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden"
    >
      {/* Glitch Keyframes */}
      <style>{`
        @keyframes glitch {
          0% { transform: translate(0) }
          20% { transform: translate(-2px, 2px) }
          40% { transform: translate(-2px, -2px) }
          60% { transform: translate(2px, 2px) }
          80% { transform: translate(2px, -2px) }
          100% { transform: translate(0) }
        }
        .hover-glitch:hover span {
          animation: glitch 0.3s cubic-bezier(.25, .46, .45, .94) both infinite;
          display: inline-block;
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .blinking-cursor {
          animation: blink 1s step-end infinite;
        }
      `}</style>

      {/* BEFORE WIPE BUTTON */}
      {!isWiped && (
        <button
          onClick={triggerWipe}
          className="group hover-glitch relative border border-[#D62828] text-[#D62828] bg-[#D62828]/10 px-8 py-4 font-mono text-xl tracking-widest transition-all duration-300 hover:shadow-[0_0_30px_#D62828] hover:bg-[#D62828]/20 z-10"
        >
          <span>[ INITIATE MEMORY WIPE ]</span>
        </button>
      )}

      {/* WIPE OVERLAY (CRT EFFECT) */}
      {!isWiped && (
        <div
          ref={overlayRef}
          className="fixed inset-0 z-100 pointer-events-none opacity-0 origin-center"
        />
      )}

      {/* AFTER WIPE (AUTOMATIC NAVIGATION) */}
      {isWiped && (
        <div className="fixed inset-0 z-110 bg-black flex flex-col items-center justify-center pointer-events-auto">
          <div className="font-mono text-sage-green animate-pulse">
            [ REDIRECTING TO GRAHITA V.1 ]
          </div>
        </div>
      )}
    </section>
  );
}
