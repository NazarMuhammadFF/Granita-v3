"use client";

import { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch((err) => {
          console.error("Playback failed:", err);
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    // Autoplay might be blocked by browsers, so we handle it gracefully
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
    }
  }, []);

  return (
    <div className="fixed top-6 right-6 z-50">
      <audio ref={audioRef} src="/backsound4.mp3" loop />
      <button
        onClick={togglePlay}
        className="bg-white/10 hover:bg-white/20 backdrop-blur-md p-3 rounded-full transition-all duration-300 border border-white/20 text-white shadow-lg"
        aria-label={isPlaying ? "Mute Music" : "Unmute Music"}
      >
        {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
      </button>
    </div>
  );
}
