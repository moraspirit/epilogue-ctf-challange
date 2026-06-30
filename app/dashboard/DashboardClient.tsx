'use client';

import { useEffect, useState } from 'react';

export default function DashboardClient() {
  const [currentDateString, setCurrentDateString] = useState('');

  // Silently called after elevation
  useEffect(() => {
    setCurrentDateString(new Date().toISOString().split('T')[0]);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-on-surface font-body-md relative flex flex-col">
      <div className="scanline"></div>
      
      {/* TopNavBar */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-margin-desktop h-16 bg-background/80 backdrop-blur-md border-b border-outline-variant">
        <div className="flex items-center">
          <img src="/images/epilogue-logo.png" alt="Epilogue Logo" className="h-12 w-auto" />
        </div>
        <nav className="hidden md:flex gap-gutter items-center">
          <a className="font-label-caps text-label-caps text-on-surface-variant hover:text-primary-fixed transition-colors" href="#">ABOUT</a>
          <a className="font-label-caps text-label-caps text-on-surface-variant hover:text-primary-fixed transition-colors" href="#">RULES</a>
          <a className="font-label-caps text-label-caps text-on-surface-variant hover:text-primary-fixed transition-colors" href="#">CONTACT</a>
          <a
            href="https://epilogue.moraspirit.com/"
            className="flex items-center gap-2 bg-primary-container text-on-primary px-4 py-2 font-label-caps text-label-caps active:scale-95 transition-transform cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
              <path d="M13 5v2" />
              <path d="M13 17v2" />
              <path d="M13 11v2" />
            </svg>
            BUY TICKETS
          </a>
        </nav>
      </header>

      {/* Main Content Layout */}
      <main className="flex-grow pt-32 pb-40 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        {/* Dashboard Header */}
        <div className="mb-12 border-l-4 border-primary-container pl-6 py-2">
          <h1 className="font-headline-md text-4xl text-primary-fixed-dim tracking-tighter typewriter">
            AUTHENTICATION CONFIRMED.
          </h1>
          <p className="font-label-caps text-sm text-on-surface-variant mt-2 opacity-80 uppercase">
            ACCESS TIER: <span className={"text-primary-fixed"}>USER</span> | CLEARANCE: <span className={"text-primary-fixed"}>STANDARD</span>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: System Pulse & Map */}
          <section className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-surface-container-lowest border border-outline-variant p-6 relative overflow-hidden">
              {/* ID Tag */}
              <div className="absolute top-0 right-0 bg-outline-variant px-2 py-1 font-code-sm text-[10px] text-on-surface">REF_0042</div>
              <div className="flex items-center gap-3 mb-8">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-fixed">
                  <circle cx="12" cy="12" r="2" />
                  <path d="M16.2 7.8a6 6 0 0 1 0 8.4" />
                  <path d="M19.1 4.9a10 10 0 0 1 0 14.2" />
                  <path d="M7.8 16.2a6 6 0 0 1 0-8.4" />
                  <path d="M4.9 19.1a10 10 0 0 1 0-14.2" />
                </svg>
                <h2 className="font-label-caps text-lg tracking-widest text-primary-fixed">SYSTEM PULSE</h2>
              </div>
              <div className="space-y-6">
                <div className="flex justify-between items-end border-b border-outline-variant/30 pb-2">
                  <span className="font-code-sm text-on-tertiary-container text-xs">UPTIME</span>
                  <span className="font-label-caps text-primary-fixed-dim">99.8%</span>
                </div>
                <div className="flex justify-between items-end border-b border-outline-variant/30 pb-2">
                  <span className="font-code-sm text-on-tertiary-container text-xs">STATUS</span>
                  <span className="font-label-caps text-primary-fixed">OPERATIONAL</span>
                </div>
                <div className="flex justify-between items-end border-b border-outline-variant/30 pb-2">
                  <span className="font-code-sm text-on-tertiary-container text-xs">LAST CHECK</span>
                  <span className="font-code-sm text-on-surface">{currentDateString}</span>
                </div>
                <div className="flex justify-between items-center border-b border-outline-variant/30 pb-2">
                  <span className="font-code-sm text-on-tertiary-container text-xs">ACTIVE NODES</span>
                  <div className="flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary-fixed animate-pulse"></div>
                    <div className="w-2 h-2 rounded-full bg-primary-fixed animate-pulse"></div>
                    <div className="w-2 h-2 rounded-full bg-primary-fixed animate-pulse"></div>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <div className="w-full bg-surface-container-high h-4 flex gap-1 p-1">
                  <div className="bg-primary-fixed w-1/4 h-full"></div>
                  <div className="bg-primary-fixed w-1/4 h-full"></div>
                  <div className="bg-primary-fixed w-1/4 h-full"></div>
                  <div className="bg-outline-variant w-1/4 h-full"></div>
                </div>
                <p className="font-code-sm text-[10px] mt-2 text-on-tertiary-container">All systems nominal. Protected resources available via authorised endpoints.</p>
              </div>
            </div>

            {/* Map Card */}
            <div className="h-48 bg-surface-container-low border border-outline-variant overflow-hidden grayscale contrast-125 brightness-50 relative group">
              <img className="w-full h-full object-cover" alt="Satellite view of Lagaan grid" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpx4FL1V8vDLcsgv_YoIdKvJ9H8G_hs9uY72jJ44eHgZP3UiYMbmmUmjFchq4j8Z0iojdVEJbI_WiYbnh7yrslUxatjkzJOI4lJuYBvmFn3BGFoGDEpAUhSjLqBgC-LiDyLaWq6JZ0r86uDhwatYMS5lWScLwKznriGUCCbCeJAWHOmhjsax84uZOrihBWiAOybxoFgda2TB72b2Bf9F36y-X9N_6dh9Z3vwFIhBzcOEq77LjOOij4M6glz1yL0gcFJ43vMDMk3NRr"/>
              <div className="absolute inset-0 bg-primary-fixed/5 pointer-events-none"></div>
              <div className="absolute bottom-2 left-2 bg-background/80 px-2 py-1 font-code-sm text-[10px] border border-outline-variant">LOC: LAGAAN_COORD</div>
            </div>
          </section>

          {/* Right Column: Decrypted Transmission Message */}
          <section className="lg:col-span-8">
            <div className="bg-surface-container-lowest border border-primary-container/30 p-8 md:p-12 h-full flex flex-col justify-between relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary-fixed to-transparent opacity-20"></div>
              <div className="prose prose-invert max-w-none">
                <div className="mb-8 flex items-center justify-between">
                  <span className="font-label-caps text-xs text-on-tertiary-container">[ SECURE_MESSAGE_DECRYPTED ]</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-on-tertiary-container">
                    <rect width="18" height="12" x="3" y="10" rx="2" />
                    <path d="M7 10V7a5 5 0 0 1 9.9-1" />
                    <circle cx="12" cy="16" r="1" />
                  </svg>
                </div>
                
                {/* Gameplay Copy */}
                <div className="font-body-lg text-on-surface leading-relaxed space-y-6">
                  <p className="border-l-2 border-outline-variant pl-4">
                    You're in — but not all the way in.
                  </p>
                  <p>
                    This terminal recognises your identity. But identity is not the same as authority.
                  </p>
                  <p>
                    Access level determines what you can see. You are currently operating at <span className="text-primary-fixed font-bold">USER</span> tier.
                  </p>
                  <p className="text-primary-fixed/80 font-semibold">
                    The system does not hand out clearance. It verifies it.
                  </p>
                  <p>
                    Consider what proof of authority might look like — and whether the system actually checks it properly.
                  </p>
                </div>
              </div>

              {/* Action Button & Hint Area */}
              <div className="mt-12 pt-8 border-t border-outline-variant flex flex-col md:flex-row justify-between items-end md:items-center gap-4">
                <div className="font-body-md italic text-on-tertiary-container text-sm">
                  [ Access level is determined by what your session claims — not who you are. ]
                </div>
                <button 
                  className="flex items-center gap-2 font-label-caps text-primary-fixed hover:bg-primary-fixed/10 px-4 py-2 transition-all border border-primary-fixed/20 group cursor-pointer"
                  onClick={() => alert('SESSION PERSISTENCE CONFIRMED.')}
                >
                  ACKNOWLEDGE
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Bottom Navigation Shell */}
      <nav className="fixed bottom-0 left-0 w-full z-40 flex flex-wrap justify-center items-center gap-gutter py-4 px-margin-desktop bg-surface-container-lowest/90 backdrop-blur-sm border-t border-primary-fixed/30 shadow-[0_-4px_20px_rgba(0,255,65,0.1)]">
        <div className="flex items-center gap-2 text-primary-fixed">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="pulse-icon">
            <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
            <line x1="16" x2="16" y1="2" y2="6" />
            <line x1="8" x2="8" y1="2" y2="6" />
            <line x1="3" x2="21" y1="10" y2="10" />
          </svg>
          <span className="font-label-caps text-label-caps">July 28, 2026</span>
        </div>
        <div className="hidden md:block w-px h-4 bg-outline-variant mx-2"></div>
        <div className="flex items-center gap-2 text-on-surface-variant hover:text-primary-fixed transition-colors cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span className="font-label-caps text-label-caps">Lagaan</span>
        </div>
        <div className="hidden md:block w-px h-4 bg-outline-variant mx-2"></div>
        <div className="flex items-center gap-2 text-on-surface-variant hover:text-primary-fixed transition-colors cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <span className="font-label-caps text-label-caps">6:00 PM Onwards</span>
        </div>
      </nav>

      {/* Footer */}
      <footer className="w-full py-unit px-margin-desktop mb-20 flex justify-center text-center opacity-60">
        <div className="font-code-sm text-code-sm text-on-tertiary-container">
          © EPILOGUE SYSTEM — All sessions monitored. All anomalies recorded.
        </div>
      </footer>
    </div>
  );
}
