"use client";

import { useRef, useState } from "react";
import gsap from "gsap";

export default function Scene5() {
  const [wiped, setWiped] = useState(false);
  const wipeTimer = useRef<NodeJS.Timeout | null>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);

  const handleHoverEnter = () => {
    if (wiped) return;
    // Shake the whole body
    gsap.to(document.body, { x: 4, y: -4, rotation: 0.5, duration: 0.05, repeat: -1, yoyo: true });
    
    // Start 3 second wipe timer
    wipeTimer.current = setTimeout(() => {
      executeWipe();
    }, 3000);
  };

  const handleHoverLeave = () => {
    if (wiped) return;
    // Stop shaking
    gsap.killTweensOf(document.body);
    gsap.to(document.body, { x: 0, y: 0, rotation: 0, duration: 0.1 });
    
    // Cancel wipe timer
    if (wipeTimer.current) {
      clearTimeout(wipeTimer.current);
    }
  };

  const executeWipe = () => {
    if (wiped) return;
    setWiped(true);
    
    // Stop shaking
    gsap.killTweensOf(document.body);
    gsap.to(document.body, { x: 0, y: 0, rotation: 0, duration: 0 });

    // CRT collapse animation
    const tl = gsap.timeline();
    tl.to(flashRef.current, { backgroundColor: "#ffffff", opacity: 1, duration: 0.1 })
      .to(document.body, { overflow: "hidden", duration: 0 }) // lock scroll
      .to(overlayRef.current, {
        scaleY: 0.005,
        duration: 0.4,
        ease: "power2.inOut",
        backgroundColor: "#ffffff"
      }, "+=0.1")
      .to(overlayRef.current, {
        scaleX: 0,
        opacity: 0,
        duration: 0.3,
        ease: "power3.in"
      }, "+=0.1")
      .to(".wipe-text", { opacity: 1, duration: 2, ease: "power2.out" });
  };

  return (
    <section className="min-h-screen w-full flex items-center justify-center relative z-20 bg-obsidian">
      
      {/* Wipe Overlay covering everything when triggered */}
      <div 
        ref={overlayRef}
        className="fixed inset-0 z-50 pointer-events-none opacity-0 flex items-center justify-center bg-obsidian"
        style={{ transformOrigin: "center center" }}
      >
         <div ref={flashRef} className="absolute inset-0 opacity-0" />
      </div>

      {!wiped ? (
        <div className="flex flex-col items-center">
          <p className="text-muted-ash font-mono text-sm tracking-widest mb-12 uppercase opacity-50">
            End of Pitch Sequence
          </p>
          
          <button
            onMouseEnter={handleHoverEnter}
            onMouseLeave={handleHoverLeave}
            onClick={executeWipe}
            className="group relative px-8 py-4 bg-transparent border border-red-900/50 rounded-none overflow-hidden transition-all duration-300 hover:border-red-500 hover:shadow-[0_0_30px_rgba(239,68,68,0.4)]"
          >
            <div className="absolute inset-0 bg-red-600/10 -translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <span className="relative font-mono text-red-500/80 group-hover:text-red-400 font-bold tracking-[0.3em] z-10 transition-colors">
              [ INITIATE MEMORY WIPE ]
            </span>
          </button>

          <p className="text-muted-ash font-mono text-xs mt-6 opacity-30 group-hover:opacity-100 transition-opacity">
            Hold for 3 seconds to confirm.
          </p>
        </div>
      ) : (
        <a 
          href="#"
          className="wipe-text fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[60] font-mono text-crisp-white tracking-[0.5em] text-sm opacity-0 hover:text-sage-green transition-colors duration-300"
        >
          [ RETURN TO CANVAS ]
        </a>
      )}

    </section>
  );
}
