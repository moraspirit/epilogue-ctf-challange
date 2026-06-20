'use client';

import { useState, useEffect } from 'react';
import Script from 'next/script';

export default function PortalAdmin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-on-surface font-code-sm flex flex-col items-center justify-center p-4">
      {/* Load the public login logic file */}
      <Script src="/js/login-logic.js" strategy="beforeInteractive" />

      <div className="w-full max-w-lg border border-outline-variant bg-surface-container-lowest p-8">
        <div className="mb-8 border-b border-outline-variant pb-4">
          <p className="text-primary-fixed mb-2 uppercase">
            System Designation: <span className="text-on-surface">PORTAL-X7</span>
          </p>
          <p className="text-error mb-6 uppercase">
            Access Level: <span className="text-on-error-container font-bold">RESTRICTED</span>
          </p>
          <h1 className="font-headline-lg text-headline-md text-primary-fixed uppercase mb-2">
            Identify yourself.
          </h1>
          <p className="text-on-surface-variant font-body-md">
            This terminal is not for visitors.<br/>
            If you found this path — you already know more than you were supposed to.<br/>
            Credentials are required to proceed.
          </p>
        </div>

        <form onSubmit={(e) => {
          e.preventDefault();
          if ((window as any).authenticate) {
            (window as any).authenticate(e, username, password);
          } else {
            console.error('Authentication module not loaded.');
          }
        }} className="space-y-6">
          <div className="space-y-2">
            <label className="block text-primary-fixed font-label-caps uppercase">
              OPERATOR ID
            </label>
            <input 
              type="text" 
              placeholder="ax9vortex"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-surface-dim border-b-2 border-outline-variant focus:border-primary-fixed focus:outline-none p-3 text-on-surface font-code-sm transition-colors"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-primary-fixed font-label-caps uppercase">
              ACCESS CODE
            </label>
            <input 
              type="password" 
              placeholder="••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-surface-dim border-b-2 border-outline-variant focus:border-primary-fixed focus:outline-none p-3 text-on-surface font-code-sm transition-colors"
            />
          </div>
          
          <div id="error-msg" className="hidden bg-error-container/20 border-l-2 border-error p-4">
            <p className="text-error font-bold mb-1">AUTHENTICATION FAILED.</p>
            <p className="text-error/80 text-sm">
              The system does not recognise you — yet.<br/>
              The answer is closer than you think. Look at what the page is already running.
            </p>
          </div>

          <button 
            type="submit"
            className="w-full bg-primary-container text-on-primary py-4 font-label-caps font-bold tracking-widest cyber-border hover:bg-primary-fixed-dim transition-all active:translate-y-1 active:shadow-none"
          >
            [ AUTHENTICATE ]
          </button>
        </form>

        <div className="mt-8 pt-4 border-t border-outline-variant/50 text-xs text-on-surface-variant/50 space-y-2">
          <p>
            All authentication attempts are recorded and timestamped.<br/>
            Unauthorised access will be reported to system administrators.
          </p>
          <p className="italic mt-4 opacity-50">
            Forgot your credentials? Contact your system administrator.<br/>
            [ No contact information available ]
          </p>
        </div>
      </div>
    </div>
  );
}
