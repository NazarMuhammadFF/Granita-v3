"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const CHARS = "ABCDEFGH!<>-_\\/[]{}—=+*^?#________";

interface ScrambleTextProps {
  text: string;
  as?: React.ElementType;
  className?: string;
}

export default function ScrambleText({ text, as: Tag = "h2", className = "" }: ScrambleTextProps) {
  const ref = useRef<HTMLElement>(null);
  // Initially set text to obfuscated state if you want, but better to keep it blank or raw then scramble.
  const [displayText, setDisplayText] = useState("");
  const isAnimated = useRef(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    if (!ref.current) return;

    const scramble = () => {
      if (isAnimated.current) return;
      isAnimated.current = true;
      let frame = 0;
      const length = text.length;
      const duration = 50; // frames
      
      const animate = () => {
        let result = "";
        for (let i = 0; i < length; i++) {
          // Reveal character progressively from left to right as frames advance
          const revealThreshold = (i / length) * duration;
          if (frame >= duration || (frame > revealThreshold && Math.random() > 0.2)) {
            result += text[i];
          } else {
            result += CHARS[Math.floor(Math.random() * CHARS.length)];
          }
        }
        setDisplayText(result);
        if (frame < duration) {
          frame++;
          requestAnimationFrame(animate);
        } else {
          setDisplayText(text); // Ensure final string is exactly correct
        }
      };
      animate();
    };

    ScrollTrigger.create({
      trigger: ref.current,
      start: "top 85%",
      onEnter: () => scramble(),
      once: true
    });
  }, [text]);

  return <Tag ref={ref} className={className}>{displayText || text}</Tag>;
}
