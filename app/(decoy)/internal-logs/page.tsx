import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'EPILOGUE // ACCESS DENIED',
};

export default function InternalLogs() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-on-surface font-code-sm flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-lg border border-error bg-surface-container-lowest p-8">
        <h1 className="font-headline-lg text-error uppercase mb-4">
          403 — RESTRICTED ZONE
        </h1>
        <div className="space-y-4 text-error/80 text-lg">
          <p>You reached somewhere real.</p>
          <p>But this is not the path.</p>
          <p>Go back. Think again.</p>
        </div>
        <div className="mt-8 pt-4 border-t border-error/30 text-error font-bold">
          — EPILOGUE SYSTEM
        </div>
      </div>
    </div>
  );
}
