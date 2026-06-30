import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen selection:bg-primary-container selection:text-on-primary bg-background text-on-surface font-body-md font-body-md">
      {/* Subtle Background Grid Overlay */}
      <div className="fixed inset-0 grid-overlay pointer-events-none z-0"></div>

      {/* TopNavBar */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-margin-mobile md:px-margin-desktop h-16 bg-background/80 backdrop-blur-md border-b border-outline-variant dark:border-outline-variant">
        <div className="flex items-center">
          <img src="/images/epilogue-logo.png" alt="Epilogue Logo" className="h-12 w-auto" />
        </div>
        <div className="hidden md:flex items-center gap-gutter">
          <a className="font-label-caps text-label-caps text-on-surface-variant dark:text-on-surface-variant hover:text-primary-fixed transition-colors" href="#">
            ABOUT
          </a>
          <a className="font-label-caps text-label-caps text-on-surface-variant dark:text-on-surface-variant hover:text-primary-fixed transition-colors" href="#">
            RULES
          </a>
          <a className="font-label-caps text-label-caps text-on-surface-variant dark:text-on-surface-variant hover:text-primary-fixed transition-colors" href="#">
            CONTACT
          </a>
        </div>
        <a
          href="https://epilogue.moraspirit.com/"
          className="bg-primary-container text-on-primary font-label-caps text-label-caps px-6 py-2 cyber-border hover:bg-primary-fixed-dim transition-all active:scale-95 duration-150"
        >
          BUY TICKETS
        </a>
      </nav>

      <main className="relative z-10 pt-16 pb-28 md:pb-32">
        {/* Hero Section */}
        <section className="min-h-[calc(100vh-64px)] flex flex-col md:flex-row items-center px-margin-mobile md:px-margin-desktop gap-12 py-12 md:py-0 overflow-hidden">
          {/* Hero Left: Branding & Copy */}
          <div className="flex-1 space-y-6 max-w-2xl">
            <div className="space-y-1">
              <p className="font-label-caps text-label-caps text-primary-fixed tracking-[0.2em] flex items-center gap-2">
                <span className="w-2 h-2 bg-primary-fixed inline-block animate-pulse"></span>
                A NIGHT OF MUSICAL BRILLIANCE
              </p>
              <h1 className="font-display-lg text-[64px] md:text-display-lg leading-none text-primary-fixed neon-glow uppercase">
                EPILOGUE 26
              </h1>
            </div>
            <div className="space-y-4">
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
                You weren't supposed to find this.
              </h2>
              <p className="font-body-lg text-body-lg text-primary-fixed max-w-lg leading-relaxed font-semibold">
                Someone left a door open inside the EPILOGUE system. Behind it: a flag, a secret, and a pair of tickets to EPILOGUE '26 waiting for whoever is clever enough to claim them.
              </p>
              <div className="space-y-4 text-on-surface-variant">
                <p className="font-body-lg text-body-lg max-w-lg leading-relaxed">
                  This is not a game with instructions.<br />
                  This is not a tutorial.<br />
                  If you need to be told where to start — you're already lost.
                </p>
                <p className="font-body-lg text-body-lg max-w-lg leading-relaxed">
                  The system has cracks. Find them.<br />
                  The flag is real. The tickets are real.<br />
                  The only question is whether you are.
                </p>
              </div>
              <div className="bg-surface-container-low border-l-2 border-primary-fixed p-4 font-code-sm text-code-sm text-primary-fixed/80 bg-opacity-50">
                <span className="opacity-50">[ ENCRYPTED_STUB ]</span><br/>
                System initialization complete. Waveform patterns detected at 432Hz. Authorization token generated for the curious and the bold.
              </div>
            </div>
            <div className="pt-8 relative">
              <div className="absolute -left-4 top-0 w-[2px] h-[120%] bg-primary-fixed"></div>
              <div className="absolute -left-4 top-[120%] w-[120px] h-[2px] bg-primary-fixed"></div>
              
              <button className="group relative flex items-center gap-2 bg-[#00FF41] text-black px-6 py-3 font-code-sm font-bold tracking-widest hover:bg-[#00cc33] transition-colors">
                <span>ENTER THE SYSTEM</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Hero Right: High-Energy Visual */}
          <div className="flex-1 w-full relative group">
            <div className="absolute -top-10 -right-10 w-32 h-32 border-t-2 border-r-2 border-primary-fixed/30 pointer-events-none"></div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 border-b-2 border-l-2 border-primary-fixed/30 pointer-events-none"></div>
            <div className="relative overflow-hidden aspect-[4/5] md:aspect-square bg-surface-container-high border border-outline-variant">
              <Image 
                src="/images/hero-concert.png" 
                alt="Epilogue Concert" 
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover grayscale contrast-125 opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 ease-in-out scale-105 group-hover:scale-100" 
              />
              {/* Digital Glitch Overlay Elements */}
              <div className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm border border-primary-fixed/50 px-3 py-1 font-code-sm text-code-sm text-primary-fixed">
                REF_ID: //TRM_8829
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60"></div>
            </div>
          </div>
        </section>

        {/* Rules Section */}
        <section className="py-24 px-margin-mobile md:px-margin-desktop bg-surface-container border-t border-outline-variant relative">
          <h2 className="font-headline-lg text-headline-lg text-primary-fixed mb-12">
            DIRECTIVES
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border-l-2 border-primary-fixed pl-6 py-2">
              <p className="font-label-caps text-primary-fixed mb-2">RULE 1</p>
              <p className="font-body-md text-on-surface">No automated scanners. No brute-force tools. Intelligence only.</p>
            </div>
            <div className="border-l-2 border-primary-fixed pl-6 py-2">
              <p className="font-label-caps text-primary-fixed mb-2">RULE 2</p>
              <p className="font-body-md text-on-surface">One flag exists. First valid submission wins.</p>
            </div>
            <div className="border-l-2 border-primary-fixed pl-6 py-2">
              <p className="font-label-caps text-primary-fixed mb-2">RULE 3</p>
              <p className="font-body-md text-on-surface">The path is linear. Each discovery leads to the next.</p>
            </div>
            <div className="border-l-2 border-primary-fixed pl-6 py-2">
              <p className="font-label-caps text-primary-fixed mb-2">RULE 4</p>
              <p className="font-body-md text-on-surface">If something looks like a dead end — look closer.</p>
            </div>
          </div>
          <p className="mt-12 font-code-sm text-on-surface-variant italic">
            The system does not forgive impatience.
          </p>
        </section>

        {/* Hidden Transmission Log - CTF Step 1 */}
        <div dangerouslySetInnerHTML={{__html: `
        <!-- You're already looking where most people don't. That's a good sign. -->
        <section id="transmission-log" style="display:none;">
          <p>TRANSMISSION // INTERCEPTED</p>
          <p>
            Search engines are obedient. They go where they're told — and they stay away from where they're not.
            Find what this system has tried to hide from them.
          </p>
          <p>— ε</p>
        </section>
        `}} />

      </main>

      {/* Footer */}
      <footer className="w-full py-2 mb-[60px] flex justify-center text-center bg-[#0a0a0a] border-t border-[#3b4b37] relative z-30">
        <p className="font-code-sm text-xs text-[#616060]">
          © EPILOGUE SYSTEM — All sessions monitored. All anomalies recorded.<span className="text-[#00FF41] animate-pulse ml-1">|</span>
        </p>
      </footer>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 w-full flex justify-center items-center gap-6 py-4 bg-[#121414] border-t border-[#3b4b37] z-40">
        {/* Pill 1: Date */}
        <div className="flex items-center gap-3 text-[#b9ccb2] font-code-sm text-[15px] tracking-wide">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
            <line x1="16" x2="16" y1="2" y2="6" />
            <line x1="8" x2="8" y1="2" y2="6" />
            <line x1="3" x2="21" y1="10" y2="10" />
          </svg>
          <span>July 28, 2026</span>
        </div>
        <div className="w-px h-6 bg-[#3b4b37]"></div>
        {/* Pill 2: Venue */}
        <div className="flex items-center gap-3 text-[#00FF41] font-code-sm text-[15px] tracking-wide font-medium">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span>Lagaan</span>
        </div>
        <div className="w-px h-6 bg-[#3b4b37]"></div>
        {/* Pill 3: Time */}
        <div className="flex items-center gap-3 text-[#b9ccb2] font-code-sm text-[15px] tracking-wide">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <span>6:00 PM Onwards</span>
        </div>
      </nav>
    </div>
  );
}
