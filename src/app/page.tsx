"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Invitation from "@/components/Invitation";

export default function Home() {
  const [viewState, setViewState] = useState<"cover" | "video" | "invitation">("cover");
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);


  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleOpenVideo = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);

    // Start background music when tapping to open invitation
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.log("Audio playback failed", e));
      setIsPlayingMusic(true);
    }

    // Cinematic delay for animation completion
    setTimeout(() => {
      setViewState("invitation");
      setIsTransitioning(false);
    }, 2500);
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlayingMusic) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlayingMusic(!isPlayingMusic);
    }
  };

  return (
    <div className="min-h-[100dvh] w-full relative bg-[#fdfbf7] flex flex-col font-cormorant text-[#610b13] overflow-hidden">

      {/* Hidden Audio Element */}
      <audio ref={audioRef} src="/bg-sound.mp3" loop />

      {/* Global Music Button Top Right */}
      <div className="fixed top-6 right-6 z-50">
        <button
          onClick={toggleMusic}
          className="w-10 h-10 rounded-full bg-[#73242e] flex items-center justify-center text-[#f9f6f0] shadow-md transition-transform hover:scale-105"
        >
          {isPlayingMusic ? (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" /></svg>
          ) : (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" strokeOpacity="0.5" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" /></svg>
          )}
        </button>
      </div>

      {/* --- 1. COVER STATE --- */}
      {viewState === "cover" && (
        <div
          onClick={handleOpenVideo}
          className={`absolute inset-0 z-50 flex flex-col items-center justify-center cursor-pointer bg-[#f9f6f0] p-4 overflow-hidden transition-all duration-[2000ms] ${isTransitioning ? 'opacity-0 scale-[1.15] blur-sm pointer-events-none' : 'opacity-100 scale-100'}`}
        >
          {/* Transition Rings Animation */}
          {isTransitioning && (
            <div className="absolute inset-0 z-[60] flex items-center justify-center pointer-events-none">
              <div className="absolute w-20 h-20 border-[3px] border-[#c0a062] rounded-full animate-[ping_2.5s_cubic-bezier(0,0,0.2,1)_forwards]"></div>
              <div className="absolute w-32 h-32 border-[1px] border-[#73242e] rounded-full animate-[ping_3s_cubic-bezier(0,0,0.2,1)_forwards] opacity-60" style={{ animationDelay: '0.3s' }}></div>
            </div>
          )}

          {/* Golden Border Frame */}
          <div className="absolute inset-3 sm:inset-4 md:inset-6 border-[1.5px] border-[#c0a062] rounded-xl sm:rounded-2xl opacity-70 z-0 pointer-events-none">
            <div className="absolute inset-1 sm:inset-[6px] border border-[#d4af37]/40 rounded-lg sm:rounded-xl"></div>
          </div>

          <div className="relative z-10 w-full flex flex-col items-center h-full pt-10 sm:pt-14 pb-8 sm:pb-12 px-2 animate-fade-in flex-1">

            {/* Top Text Section */}
            <div className="flex flex-col items-center w-full z-20 mt-4 sm:mt-6 mb-2">
              <h2 className="font-cinzel text-xs sm:text-sm md:text-base tracking-[0.4em] font-semibold text-[#73242e] uppercase text-center drop-shadow-sm">
                The Wedding Of
              </h2>
              <div className="w-12 h-px bg-[#c0a062] opacity-60 mt-4"></div>
            </div>

            {/* Central Graphic */}
            <div className="relative flex flex-col items-center justify-start w-full max-w-[450px] md:max-w-[550px] flex-1 min-h-0 mt-4 mb-4 z-20">

              {/* Central Illustration */}
              <div className="relative w-full flex-1 z-10 shrink-0">
                <Image
                  src="/couple-2.png"
                  alt="Hiruni and Rusiru Illustration"
                  fill
                  className="object-contain object-center drop-shadow-xl"
                  priority
                />
              </div>

            </div>

            {/* Tap Button (Heart) */}
            <div className="flex flex-col items-center mt-2 mb-12 sm:mb-8 md:mb-6 z-30 shrink-0">
              <button className="flex flex-col items-center group cursor-pointer focus:outline-none">
                <p className="font-cinzel tracking-[0.4em] text-[10px] md:text-xs font-semibold text-[#8a764d] uppercase mb-2 sm:mb-3 group-hover:text-[#73242e] transition-colors">Tap to Open</p>
                <div className="relative w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 flex items-center justify-center animate-[pulse_2s_infinite] group-hover:scale-110 transition-transform">
                  <svg width="100%" height="100%" viewBox="0 0 24 24" fill="#73242e" className="drop-shadow-[0_0_15px_rgba(115,36,46,0.5)] opacity-90 group-hover:opacity-100 transition-opacity">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}



      {/* --- 3. INVITATION STATE --- */}
      {viewState === "invitation" && (
        <Invitation />
      )}

    </div>
  );
}
