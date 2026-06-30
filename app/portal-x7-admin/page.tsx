'use client';

import { useState, useEffect, useRef } from 'react';
import Script from 'next/script';

export default function PortalAdmin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [hasError, setHasError] = useState(false);
  const errorMsgRef = useRef<HTMLDivElement>(null);

  // Scramble matrix effect on label mouseenter
  const handleLabelMouseEnter = (e: React.MouseEvent<HTMLLabelElement>) => {
    const label = e.currentTarget;
    const originalText = label.getAttribute('data-text') || label.innerText;
    if (!label.getAttribute('data-text')) {
      label.setAttribute('data-text', originalText);
    }
    
    let iterations = 0;
    const interval = setInterval(() => {
      label.innerText = originalText
        .split("")
        .map((letter, index) => {
          if (index < iterations) return originalText[index];
          return String.fromCharCode(65 + Math.floor(Math.random() * 26));
        })
        .join("");
      
      if (iterations >= originalText.length) clearInterval(interval);
      iterations += 1 / 3;
    }, 30);
  };

  // Sync state with DOM modification made by public/js/login-logic.js
  useEffect(() => {
    const target = errorMsgRef.current;
    if (!target) return;
    
    const observer = new MutationObserver(() => {
      const isHidden = target.classList.contains('hidden');
      setHasError(!isHidden);
    });
    
    observer.observe(target, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  // Atmospheric scanline logic
  useEffect(() => {
    const scanner = document.getElementById('scanner');
    if (!scanner) return;
    
    let scanPos = 0;
    let visible = false;
    let frameId: number;

    const animateScanner = () => {
      if (!visible) {
        if (Math.random() > 0.99) {
          visible = true;
          scanner.style.opacity = '1';
        }
      } else {
        scanPos += 2;
        scanner.style.top = scanPos + 'px';
        if (scanPos > window.innerHeight) {
          scanPos = 0;
          visible = false;
          scanner.style.opacity = '0';
        }
      }
      frameId = requestAnimationFrame(animateScanner);
    };

    animateScanner();
    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <div className="font-body-md text-on-surface circuit-bg min-h-screen flex flex-col bg-[#0a0a0a]">
      {/* Load the public login logic file */}
      <Script src="/js/login-logic.js" strategy="afterInteractive" />

      {/* TopNavBar */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-margin-desktop h-16 bg-background/80 backdrop-blur-md border-b border-outline-variant dark:border-outline-variant">
        <div className="flex items-center">
          <img src="/images/epilogue-logo.png" alt="Epilogue Logo" className="h-12 w-auto" />
        </div>
        <div className="hidden md:flex items-center gap-gutter">
          <a className="font-label-caps text-label-caps text-on-surface-variant dark:text-on-surface-variant hover:text-primary-fixed transition-colors" href="#">ABOUT</a>
          <a className="font-label-caps text-label-caps text-on-surface-variant dark:text-on-surface-variant hover:text-primary-fixed transition-colors" href="#">RULES</a>
          <a className="font-label-caps text-label-caps text-on-surface-variant dark:text-on-surface-variant hover:text-primary-fixed transition-colors" href="#">CONTACT</a>
          <a
            href="https://epilogue.moraspirit.com/"
            className="ml-4 px-4 py-2 bg-primary-container text-on-primary font-label-caps text-label-caps active:scale-95 transition-transform duration-150"
          >
            BUY TICKETS
          </a>
        </div>
        <button className="md:hidden text-on-surface">
          <span className="material-symbols-outlined">menu</span>
        </button>
      </nav>

      {/* Main Content: Login Terminal */}
      <main className="flex-grow flex items-center justify-center pt-24 pb-32 px-margin-mobile">
        <div className="max-w-md w-full">
          {/* Header Section */}
          <div className="text-center mb-8">
            <span className="inline-block px-3 py-1 bg-primary-container/10 border border-primary-container/30 text-primary-fixed font-label-caps text-[10px] tracking-widest mb-4">
              PORTAL-X7 // RESTRICTED ACCESS
            </span>
            <h1 className="font-headline-lg text-headline-lg text-white mb-2 uppercase tracking-tight">
              Identify yourself.
            </h1>
            <p className="font-code-sm text-code-sm text-on-surface-variant">
              This terminal is not for visitors.<br />
              If you found this path — you already know more than you were supposed to.<br />
              Credentials are required to proceed.
            </p>
          </div>

          {/* Authentication Failure Warning */}
          {hasError && (
            <div className="mb-6 p-4 bg-error-container/20 border border-error-container text-error font-code-sm text-sm flex items-center gap-3 animate-pulse">
              <span className="material-symbols-outlined">warning</span>
              <span>AUTHENTICATION FAILED.<br/>The system does not recognise you — yet.<br/>The answer is closer than you think. Look at what the page is already running.</span>
            </div>
          )}

          {/* Login Card */}
          <div className={`bg-surface-container-lowest border ${hasError ? 'border-error-container shadow-[0_0_15px_rgba(147,0,10,0.3)]' : 'border-primary-container neon-glow'} p-8 relative overflow-hidden transition-all duration-300`}>
            {/* Terminal ID Tag */}
            <div className="absolute top-0 right-0 p-2 font-code-sm text-[10px] text-primary-fixed/50 uppercase tracking-tighter">
              REF_0042_LOGIN
            </div>
            
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                if ((window as any).authenticate) {
                  (window as any).authenticate(e, username, password);
                } else {
                  console.error('Authentication module not loaded.');
                }
              }} 
              className="space-y-6"
            >
              <div className="space-y-2">
                <label 
                  className="block font-label-caps text-label-caps text-primary-fixed select-none cursor-pointer" 
                  onMouseEnter={handleLabelMouseEnter}
                  htmlFor="operator-id"
                >
                  OPERATOR ID
                </label>
                <div className={`flex items-center border-b ${hasError ? 'border-error-container' : 'border-outline-variant focus-within:border-primary-fixed'} transition-colors group`}>
                  <span className="text-primary-fixed font-code-sm mr-2 opacity-0 group-focus-within:opacity-100 transition-opacity">&gt;</span>
                  <input 
                    className="w-full bg-transparent border-none focus:outline-none focus:ring-0 text-primary-fixed font-label-caps placeholder:text-on-tertiary-container/30 py-2" 
                    id="operator-id" 
                    name="operator-id" 
                    placeholder="ax9vortex" 
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label 
                  className="block font-label-caps text-label-caps text-primary-fixed select-none cursor-pointer" 
                  onMouseEnter={handleLabelMouseEnter}
                  htmlFor="access-code"
                >
                  ACCESS CODE
                </label>
                <div className={`flex items-center border-b ${hasError ? 'border-error-container' : 'border-outline-variant focus-within:border-primary-fixed'} transition-colors group`}>
                  <span className="text-primary-fixed font-code-sm mr-2 opacity-0 group-focus-within:opacity-100 transition-opacity">&gt;</span>
                  <input 
                    className="w-full bg-transparent border-none focus:outline-none focus:ring-0 text-primary-fixed font-label-caps placeholder:text-on-tertiary-container/30 py-2" 
                    id="access-code" 
                    name="access-code" 
                    placeholder="••••••••••" 
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              {/* Hidden target used by static login-logic.js script */}
              <div id="error-msg" ref={errorMsgRef} className="hidden" />

              <div className="pt-4 relative group">
                <div className="absolute -inset-0.5 bg-primary-container opacity-20 group-hover:opacity-40 transition duration-300 blur-sm rounded-none"></div>
                <button 
                  className="relative w-full py-4 bg-primary-container text-on-primary font-headline-md text-headline-md tracking-widest active:scale-[0.98] transition-all hover:translate-x-1 hover:-translate-y-1 cursor-pointer" 
                  type="submit"
                >
                  AUTHENTICATE
                </button>
              </div>
            </form>
          </div>
          
          <p className="mt-6 text-center italic font-body-md text-on-tertiary-container text-sm opacity-80">
            All authentication attempts are recorded and timestamped.<br />
            Unauthorised access will be reported to system administrators.
          </p>
        </div>
      </main>

      {/* BottomNavBar (Status Bar) */}
      <div className="fixed bottom-0 left-0 w-full z-40 flex justify-center items-center gap-gutter py-4 px-margin-desktop bg-surface-container-lowest/90 backdrop-blur-sm border-t border-primary-fixed/30" style={{ boxShadow: '0 -4px 20px rgba(0, 255, 65, 0.1)' }}>
        <div className="flex items-center gap-2 text-primary-fixed font-label-caps text-label-caps">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="pulse-icon">
            <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
            <line x1="16" x2="16" y1="2" y2="6" />
            <line x1="8" x2="8" y1="2" y2="6" />
            <line x1="3" x2="21" y1="10" y2="10" />
          </svg>
          <span>JULY 28, 2026</span>
        </div>
        <div className="h-4 w-px bg-outline-variant mx-2"></div>
        <div className="flex items-center gap-2 text-on-surface-variant font-label-caps text-label-caps hover:text-primary-fixed-dim transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span>LAGAAN</span>
        </div>
        <div className="h-4 w-px bg-outline-variant mx-2"></div>
        <div className="flex items-center gap-2 text-on-surface-variant font-label-caps text-label-caps hover:text-primary-fixed-dim transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <span>6:00 PM ONWARDS</span>
        </div>
      </div>

      {/* Footer */}
      <footer className="w-full py-unit px-margin-desktop mb-20 flex justify-center text-center opacity-60">
        <p className="font-code-sm text-code-sm text-on-tertiary-container typewriter">
          © EPILOGUE SYSTEM — All sessions monitored. All anomalies recorded.
        </p>
      </footer>

      {/* Atmosphere/Grid Decoration */}
      <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
        <div className="absolute top-10 right-10 w-64 h-64 bg-primary-container/5 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-primary-container/5 rounded-full blur-[120px]"></div>
        {/* Animated Scanner Line */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-primary-container/20 shadow-[0_0_10px_rgba(0,255,65,0.5)] opacity-0" id="scanner"></div>
      </div>
    </div>
  );
}
