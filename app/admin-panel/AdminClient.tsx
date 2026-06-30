'use client';

import { useEffect, useState } from 'react';

export default function AdminClient() {
  const [streamText, setStreamText] = useState('');
  const [barHeights, setBarHeights] = useState<number[]>(Array(40).fill(10));

  // Background status check call
  useEffect(() => {
    fetch('/api/status').catch(console.error);
  }, []);

  // Live hex stream logging generator
  useEffect(() => {
    const hexChars = '0123456789ABCDEF';
    const generateStream = () => {
      let content = '';
      for (let i = 0; i < 100; i++) {
        content += `0x${hexChars[Math.floor(Math.random() * 16)]}${hexChars[Math.floor(Math.random() * 16)]} `;
      }
      setStreamText(content);
    };
    const interval = setInterval(generateStream, 150);
    return () => clearInterval(interval);
  }, []);

  // Waveform equalizer animation
  useEffect(() => {
    const interval = setInterval(() => {
      setBarHeights(Array.from({ length: 40 }, () => Math.random() * 100));
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="cyber-grid min-h-screen flex flex-col font-body-md text-body-md bg-[#0a0a0a] selection:bg-primary-container selection:text-on-primary-container">
      {/* TopNavBar */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-margin-desktop h-16 bg-background/80 backdrop-blur-md border-b border-outline-variant">
        <div className="flex items-center">
          <img src="/images/epilogue-logo.png" alt="Epilogue Logo" className="h-12 w-auto" />
        </div>
        <div className="hidden md:flex items-center gap-gutter">
          <a className="font-label-caps text-label-caps text-on-surface-variant hover:text-primary-fixed transition-colors" href="#">ABOUT</a>
          <a className="font-label-caps text-label-caps text-on-surface-variant hover:text-primary-fixed transition-colors" href="#">RULES</a>
          <a className="font-label-caps text-label-caps text-on-surface-variant hover:text-primary-fixed transition-colors" href="#">CONTACT</a>
          <div className="w-px h-4 bg-outline-variant mx-2"></div>
          <a
            href="https://epilogue.moraspirit.com/"
            className="px-6 py-2 bg-primary-container text-on-primary-container font-label-caps text-label-caps rounded-sm hover:scale-95 transition-transform duration-150 cursor-pointer"
          >
            BUY TICKETS
          </a>
        </div>
        <button className="md:hidden text-primary-fixed">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="4" x2="20" y1="6" y2="6" />
            <line x1="4" x2="20" y1="12" y2="12" />
            <line x1="4" x2="20" y1="18" y2="18" />
          </svg>
        </button>
      </nav>

      {/* Main Content Canvas */}
      <main className="flex-grow pt-32 pb-40 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        {/* Header Section */}
        <header className="mb-12">
          <h1 className="font-headline-lg text-headline-lg text-primary-fixed glitch-text uppercase tracking-tighter">
            ELEVATION CONFIRMED.
          </h1>
          <div className="flex items-center gap-4 mt-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-fixed animate-pulse">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            <p className="font-code-sm text-code-sm text-on-surface-variant uppercase tracking-widest">
              ACCESS TIER: <span className="text-primary-fixed">ADMIN</span> | CLEARANCE: <span className="text-primary-fixed">UNRESTRICTED</span>
            </p>
          </div>
        </header>

        {/* Central Dashboard Card */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          {/* Sidebar Stats */}
          <aside className="lg:col-span-3 space-y-gutter">
            <div className="bg-[#111111] p-4 border border-outline-variant relative">
              <div className="absolute top-2 right-2 font-code-sm text-on-surface-variant/40 text-[10px]">REF_SYS_LOG</div>
              <h3 className="font-label-caps text-label-caps text-primary-fixed mb-4">SYSTEM LOAD</h3>
              <div className="space-y-2">
                <div className="flex justify-between font-code-sm text-code-sm">
                  <span>CPU_UTIL</span>
                  <span className="text-primary-fixed">42.8%</span>
                </div>
                <div className="w-full bg-surface-variant h-1 overflow-hidden">
                  <div className="bg-primary-fixed h-full w-[42.8%]"></div>
                </div>
                <div className="flex justify-between font-code-sm text-code-sm">
                  <span>MEM_VOID</span>
                  <span className="text-primary-fixed">12.1 GB</span>
                </div>
                <div className="w-full bg-surface-variant h-1 overflow-hidden">
                  <div className="bg-primary-fixed h-full w-[68%]"></div>
                </div>
              </div>
            </div>

            <div className="bg-[#111111] p-4 border border-outline-variant">
              <h3 className="font-label-caps text-label-caps text-on-surface-variant mb-4">ANOMALIES</h3>
              <div className="space-y-3 font-code-sm text-code-sm text-primary-fixed/70">
                <div className="flex gap-2">
                  <span className="text-error">[!]</span>
                  <span>Port 4434 probe detected.</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-primary-fixed">[+]</span>
                  <span>New peer connected: 192.168.0.x</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Transmission Card */}
          <div className="lg:col-span-9 bg-[#111111] neon-glow p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-4 right-4 font-code-sm text-primary-fixed text-[12px] opacity-50 tracking-tighter">[ ENCRYPTED_BUFFER_V2 ]</div>
            
            <h2 className="font-headline-md text-headline-md text-primary-fixed mb-8 flex items-center gap-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="4 17 10 11 4 5" />
                <line x1="12" x2="20" y1="19" y2="19" />
              </svg>
              CLASSIFIED TRANSMISSIONS
            </h2>

            <div className="space-y-6 max-w-3xl">
              <p className="font-body-lg text-body-lg leading-relaxed text-on-surface">
                You have accessed the administrator view. The system accepted your credentials without question. That should concern you — or impress you, depending on which side you&apos;re on.
              </p>
              <p className="font-body-lg text-body-lg leading-relaxed text-on-surface">
                One final layer remains sealed. A vault. Locked behind an endpoint that does not appear on any public map.
              </p>
              <p className="font-body-lg text-body-lg leading-relaxed text-on-surface">
                You&apos;ve already been told it exists. Look at what the system quietly reported while you were logging in.
              </p>
              <p className="font-body-lg text-body-lg leading-relaxed text-primary-fixed font-bold italic border-l-4 border-primary-fixed pl-6 py-2 bg-primary-fixed/5">
                The cookie left behind after your elevation — decode it. What it reveals is the key.
              </p>
            </div>

            {/* Animated Data Stream */}
            <div className="mt-16 pt-8 border-t border-primary-fixed/20 relative">
              <div className="flex justify-between items-center mb-2 font-code-sm text-[10px] text-primary-fixed/40">
                <span>LIVE_STREAM_TX</span>
                <span>0xDEADBEEF</span>
              </div>
              <div className="h-12 terminal-scroll overflow-hidden font-code-sm text-code-sm text-primary-fixed/40 leading-tight">
                <div className="flex flex-wrap gap-x-4">
                  {streamText}
                </div>
              </div>
              <div className="pulse-line mt-4"></div>
            </div>
          </div>
        </section>

        {/* Visual Deco: Encrypted Transmission Waveform */}
        <div className="mt-12 flex justify-center w-full opacity-30">
          <div className="flex items-end gap-1 h-12">
            {barHeights.map((h, i) => (
              <div 
                key={i} 
                className="w-1 bg-primary-fixed transition-all duration-200" 
                style={{ height: `${h}%`, opacity: (h / 100) + 0.2 }}
              />
            ))}
          </div>
        </div>
      </main>

      {/* BottomNavBar */}
      <div className="fixed bottom-0 left-0 w-full z-40 flex justify-center items-center gap-gutter py-4 px-margin-desktop bg-surface-container-lowest/90 backdrop-blur-sm border-t border-primary-fixed/30 shadow-[0_-4px_20px_rgba(0,255,65,0.1)]">
        <div className="flex items-center gap-2 text-primary-fixed font-label-caps text-label-caps">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="animate-pulse">
            <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
            <line x1="16" x2="16" y1="2" y2="6" />
            <line x1="8" x2="8" y1="2" y2="6" />
            <line x1="3" x2="21" y1="10" y2="10" />
          </svg>
          <span>July 28, 2026</span>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-on-surface-variant font-label-caps text-label-caps">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span>Lagaan</span>
        </div>
        <div className="flex items-center gap-2 text-on-surface-variant font-label-caps text-label-caps">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <span>6:00 PM Onwards</span>
        </div>
      </div>

      {/* Footer */}
      <footer className="w-full py-unit px-margin-desktop mb-20 flex flex-col items-center text-center opacity-60">
        <p className="font-code-sm text-code-sm text-on-tertiary-container">© EPILOGUE SYSTEM — All sessions monitored. All anomalies recorded.</p>
        <div className="mt-4 flex gap-8">
          <span className="font-code-sm text-code-sm text-primary-fixed/60">[ STATUS: NOMINAL ]</span>
          <span className="font-code-sm text-code-sm text-primary-fixed/60">[ LATENCY: 2ms ]</span>
        </div>
      </footer>
    </div>
  );
}
