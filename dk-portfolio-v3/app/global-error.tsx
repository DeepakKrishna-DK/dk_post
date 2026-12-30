"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#020408] text-white flex items-center justify-center px-6">
        <main className="max-w-md w-full rounded-2xl border border-white/10 bg-[#040C14] p-8 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-[#FF3B30] mb-3">
            500 · Critical Error
          </p>
          <h1 className="text-2xl font-bold mb-3">Something went wrong</h1>
          <p className="text-sm text-white/70 mb-6">
            A critical rendering error occurred. Click below to reload the application.
          </p>
          <button
            type="button"
            onClick={reset}
            className="px-6 py-3 rounded-lg bg-[#00C8FF] text-[#020408] font-mono text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            Reload Application
          </button>
        </main>
      </body>
    </html>
  );
}
