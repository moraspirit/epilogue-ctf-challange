import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'EPILOGUE // ARCHIVE OFFLINE',
};

export default function ArchiveBackup() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-on-surface font-code-sm flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-lg border border-outline-variant bg-surface-container-lowest p-8">
        <div className="space-y-4 text-on-surface-variant text-lg">
          <p>This archive has been decommissioned.</p>
          <p>Nothing here. Nothing left.</p>
          <p>If you came looking for something — it was moved a long time ago.</p>
        </div>
        <div className="mt-8 pt-4 border-t border-outline-variant/30 text-on-surface font-bold">
          — EPILOGUE SYSTEM
        </div>
      </div>
    </div>
  );
}
