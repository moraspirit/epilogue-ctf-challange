'use client';

import { useEffect } from 'react';

export default function AdminClient() {
  // Keep calling /api/status so they can discover the hint in the network tab
  useEffect(() => {
    fetch('/api/status').catch(console.error);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-on-surface font-code-sm p-8">
      <header className="border-b border-error pb-6 mb-8">
        <h1 className="font-headline-lg text-error uppercase mb-2">ELEVATION CONFIRMED.</h1>
        <p className="text-on-surface-variant text-lg">Welcome, Administrator.</p>
      </header>

      <div className="bg-surface-container-high border-l-4 border-error p-8 max-w-4xl">
        <p className="font-label-caps text-error mb-4">ACCESS TIER: <span className="text-on-surface font-bold">ADMIN</span></p>
        <p className="font-label-caps text-error mb-8">CLEARANCE: <span className="text-on-surface font-bold">UNRESTRICTED</span></p>
        
        <h2 className="font-label-caps text-primary-fixed uppercase tracking-widest border-b border-outline-variant pb-2 mb-6">
          CLASSIFIED TRANSMISSIONS
        </h2>

        <div className="space-y-6 font-body-md text-on-surface-variant text-lg leading-relaxed">
          <p>
            You have accessed the administrator view.<br/>
            The system accepted your credentials without question.<br/>
            That should concern you — or impress you, depending on which side you're on.
          </p>
          <p>
            One final layer remains sealed.<br/>
            A vault. Locked behind an endpoint that does not appear on any public map.
          </p>
          <p>
            You've already been told it exists.<br/>
            Look at what the system quietly reported while you were logging in.
          </p>
          <p className="text-primary-fixed">
            The cookie left behind after your elevation — decode it.<br/>
            What it reveals is the key.
          </p>
        </div>
      </div>
    </div>
  );
}
