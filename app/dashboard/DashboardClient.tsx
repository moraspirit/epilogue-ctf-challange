'use client';

import { useEffect } from 'react';

export default function DashboardClient() {
  // Silently call /api/status in the background as requested
  useEffect(() => {
    fetch('/api/status').catch(console.error);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-on-surface font-code-sm p-8">
      <header className="border-b border-outline-variant pb-6 mb-8">
        <h1 className="font-headline-lg text-primary-fixed uppercase mb-2">AUTHENTICATION CONFIRMED.</h1>
        <p className="text-on-surface-variant text-lg">Welcome, Operator.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <div className="bg-surface-container-lowest border border-outline-variant p-6">
            <h2 className="font-label-caps text-primary-fixed uppercase mb-4 tracking-widest border-b border-outline-variant pb-2">
              System Pulse
            </h2>
            <div className="space-y-4 font-code-sm">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">UPTIME:</span>
                <span className="text-primary-fixed">99.8%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">STATUS:</span>
                <span className="text-primary-fixed animate-pulse">OPERATIONAL</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">LAST CHECK:</span>
                <span className="text-on-surface">{new Date().toISOString().split('T')[0]}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">ACTIVE NODES:</span>
                <span className="text-on-surface">3 / 3</span>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-outline-variant text-xs text-on-surface-variant italic">
              All systems nominal. Protected resources available via authorised endpoints.
            </div>
          </div>
        </div>

        <div className="md:col-span-2 space-y-6">
          <div className="bg-surface-container border border-outline-variant p-8">
            <p className="font-label-caps text-primary-fixed mb-4">ACCESS TIER: <span className="text-on-surface">USER</span></p>
            <p className="font-label-caps text-primary-fixed mb-8">CLEARANCE: <span className="text-on-surface">STANDARD</span></p>
            
            <div className="space-y-4 font-body-md text-on-surface-variant text-lg leading-relaxed">
              <p>You're in — but not all the way in.</p>
              <p>This terminal recognises your identity. But identity is not the same as authority.</p>
              <p>Access level determines what you can see. You are currently operating at <span className="text-primary-fixed font-bold">USER</span> tier.</p>
              <p>The system does not hand out clearance. It verifies it.</p>
              <p>Consider what proof of authority might look like — and whether the system actually checks it properly.</p>
            </div>
            
            <div className="mt-12 opacity-30 hover:opacity-100 transition-opacity">
              <p className="font-code-sm text-xs text-primary-fixed">
                [ Access level is determined by what your session claims — not who you are. ]
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
