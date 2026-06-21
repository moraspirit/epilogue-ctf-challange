'use client';

import { useState, useEffect } from 'react';

export default function ArchiveBackup() {
  const [typedText, setTypedText] = useState('');
  const [isGlitching, setIsGlitching] = useState(false);
  const fullText = "This archive has been decommissioned. Nothing here. Nothing left. If you came looking for something — it was moved a long time ago.";

  useEffect(() => {
    document.title = "EPILOGUE // ARCHIVE OFFLINE";
  }, []);

  // Typewriter effect with initial 1-second delay
  useEffect(() => {
    let index = 0;
    const speed = 40;
    const delayTimer = setTimeout(() => {
      const typeInterval = setInterval(() => {
        setTypedText(fullText.substring(0, index + 1));
        index++;
        if (index >= fullText.length) {
          clearInterval(typeInterval);
        }
      }, speed);
      return () => clearInterval(typeInterval);
    }, 1000);

    return () => clearTimeout(delayTimer);
  }, []);

  // Random RGB split text glitch effect
  useEffect(() => {
    const glitchInterval = setInterval(() => {
      if (Math.random() > 0.85) {
        setIsGlitching(true);
        setTimeout(() => setIsGlitching(false), 100);
      }
    }, 1000);
    return () => clearInterval(glitchInterval);
  }, []);

  return (
    <div className="bg-[#0a0a0a] min-h-screen text-on-surface select-none relative overflow-hidden flex flex-col items-center justify-center">
      {/* Subtle atmospheric radial grid */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.03] z-0" 
        style={{ backgroundImage: 'radial-gradient(#00FF41 0.5px, transparent 0.5px)', backgroundSize: '32px 32px' }}
      />
      
      {/* CRT and Scanline overlays */}
      <div className="crt-overlay"></div>
      <div className="scanline-403"></div>

      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen w-full overflow-hidden px-margin-desktop">
        {/* Massive Background Text Watermark */}
        <div className="absolute inset-0 flex items-center justify-center z-0 select-none pointer-events-none">
          <h1 className="font-display-lg text-[25vw] md:text-[35vw] faint-glow uppercase tracking-tighter leading-none">
            404
          </h1>
        </div>

        {/* Foreground Content Card */}
        <div className="relative z-10 flex flex-col items-center text-center max-w-2xl">
          {/* Restricted Title Header */}
          <div className="mb-gutter overflow-hidden">
            <h2 
              className="font-headline-lg text-headline-lg text-on-surface tracking-[0.2em] uppercase glitch-flicker transition-all duration-75"
              style={{ textShadow: isGlitching ? '2px 0 #ff0000, -2px 0 #0000ff' : 'none' }}
            >
              ARCHIVE OFFLINE
            </h2>
          </div>

          {/* Typewritten message */}
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed max-w-md mb-8 min-h-[48px] opacity-80">
            {typedText}
          </p>

          {/* Brand Signature */}
          <div className="mt-4">
            <span className="font-code-sm text-code-sm text-primary-fixed uppercase tracking-widest terminal-cursor">
              — EPILOGUE SYSTEM
            </span>
          </div>

          {/* Status Badges */}
          <div className="absolute top-[-100px] sm:top-[-120px] md:top-[-150px] flex items-center gap-2">
            <div className="w-2 h-2 bg-on-error rounded-full animate-pulse bg-red-600"></div>
            <span className="font-label-caps text-label-caps text-red-500 opacity-50 uppercase tracking-widest">[ DECOMMISSIONED ]</span>
          </div>

          <div className="absolute bottom-[-150px] flex flex-col items-center gap-1 opacity-20">
            <span className="font-code-sm text-[10px] text-on-surface uppercase tracking-tighter">ANOMALY DETECTED: REF_VOID_000</span>
            <span className="font-code-sm text-[10px] text-on-surface uppercase tracking-tighter">SESSION: MONITORING_ACTIVE</span>
          </div>
        </div>
      </main>
    </div>
  );
}
