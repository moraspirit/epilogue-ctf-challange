export default function Home() {
  return (
    <div className="min-h-screen selection:bg-primary-container selection:text-on-primary bg-background text-on-surface font-body-md font-body-md">
      {/* Subtle Background Grid Overlay */}
      <div className="fixed inset-0 grid-overlay pointer-events-none z-0"></div>

      {/* TopNavBar */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-margin-mobile md:px-margin-desktop h-16 bg-background/80 backdrop-blur-md border-b border-outline-variant dark:border-outline-variant">
        <div className="font-headline-md text-headline-md text-on-surface tracking-widest">
          [ EPILOGUE ]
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
        <button className="bg-primary-container text-on-primary font-label-caps text-label-caps px-6 py-2 cyber-border hover:bg-primary-fixed-dim transition-all active:scale-95 duration-150">
          BUY TICKETS
        </button>
      </nav>

      <main className="relative z-10 pt-16">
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
            <div className="pt-4">
              <button className="group relative flex items-center gap-4 bg-primary-container text-on-primary px-8 py-4 font-label-caps text-label-caps tracking-widest cyber-border transition-all" disabled>
                <span>ENTER THE SYSTEM</span>
                <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_forward</span>
              </button>
              <p className="mt-2 font-code-sm text-[10px] text-on-surface-variant/60">
                Authorised personnel only. All access attempts are logged.
              </p>
            </div>
          </div>

          {/* Hero Right: High-Energy Visual */}
          <div className="flex-1 w-full relative group">
            <div className="absolute -top-10 -right-10 w-32 h-32 border-t-2 border-r-2 border-primary-fixed/30 pointer-events-none"></div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 border-b-2 border-l-2 border-primary-fixed/30 pointer-events-none"></div>
            <div className="relative overflow-hidden aspect-[4/5] md:aspect-square bg-surface-container-high border border-outline-variant">
              <img className="w-full h-full object-cover grayscale contrast-125 opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 ease-in-out scale-105 group-hover:scale-100" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBo69zvC2OkO5jZBuJj8HvqJTToa5PSb9_dJCF7W51yWSbLr4BsCzyVSCAITojBwWSEKDqyINxonJWwA6nMDFs_SoA3rKHmDue00yuqdb4F4w1-I468reL8iuAumxEkH-PfZADhox2kO-7m6y7AKXV9b3bsDu8BE82zCDj1z9FpJvDIeKK7-z8Q9Quydg1t81-I0fm_xCyhvpVVGPk35etmvxIFBf2XtNOSMk0gKguhwF1-fayJLRktWRQde7et9v7sdDNGF4UWPu9u" alt="Hero Image" />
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

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 w-full z-40 flex flex-wrap justify-center items-center gap-gutter py-4 px-margin-mobile md:px-margin-desktop bg-surface-container-lowest/90 backdrop-blur-sm border-t border-primary-fixed/30" style={{ boxShadow: "0 -4px 20px rgba(0, 255, 65, 0.1)" }}>
        {/* Pill 1: Date */}
        <div className="flex items-center gap-2 text-on-surface-variant hover:text-primary-fixed transition-colors font-label-caps text-label-caps group">
          <span className="material-symbols-outlined text-[18px] group-hover:animate-pulse">calendar_today</span>
          <span>July 28, 2026</span>
        </div>
        <div className="hidden md:block w-px h-4 bg-outline-variant"></div>
        {/* Pill 2: Venue */}
        <div className="flex items-center gap-2 text-primary-fixed font-label-caps text-label-caps">
          <span className="material-symbols-outlined text-[18px] pulse-active">location_on</span>
          <span>Lagaan</span>
        </div>
        <div className="hidden md:block w-px h-4 bg-outline-variant"></div>
        {/* Pill 3: Time */}
        <div className="flex items-center gap-2 text-on-surface-variant hover:text-primary-fixed transition-colors font-label-caps text-label-caps group">
          <span className="material-symbols-outlined text-[18px] group-hover:rotate-45 transition-transform">schedule</span>
          <span>6:00 PM Onwards</span>
        </div>
      </nav>

      {/* Footer */}
      <footer className="w-full py-unit px-margin-mobile md:px-margin-desktop mb-24 md:mb-20 flex justify-center text-center opacity-60 bg-background border-t border-outline-variant">
        <p className="font-code-sm text-code-sm text-on-tertiary-container terminal-typewriter inline-block">
          © EPILOGUE SYSTEM — All sessions monitored. All anomalies recorded.
        </p>
      </footer>
    </div>
  );
}
