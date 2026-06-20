import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'EPILOGUE // SYSTEM HEALTH',
};

export default function SystemHealth() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-on-surface font-code-sm flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-lg border border-primary-fixed bg-surface-container-lowest p-8">
        <h1 className="font-headline-md text-primary-fixed uppercase mb-6">
          [ ALL SYSTEMS OPERATIONAL ]
        </h1>
        <div className="space-y-4 text-primary-fixed/80 text-lg">
          <p>There is nothing for you here.</p>
          <p>The system is fine.</p>
          <p>Are you?</p>
        </div>
        <div className="mt-8 pt-4 border-t border-primary-fixed/30 text-primary-fixed font-bold">
          — EPILOGUE SYSTEM
        </div>
      </div>
    </div>
  );
}
