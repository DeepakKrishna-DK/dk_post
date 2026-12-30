"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw, ArrowLeft } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error boundary caught:", error.digest || error.message);
  }, [error]);

  return (
    <main
      id="main-content"
      className="min-h-screen flex items-center justify-center px-6 py-24 relative"
    >
      <div className="card max-w-lg w-full p-8 sm:p-12 text-center border border-[#FF3B30]/30">
        <div className="mx-auto w-16 h-16 rounded-2xl bg-[#FF3B30]/10 border border-[#FF3B30]/30 flex items-center justify-center mb-6">
          <AlertTriangle className="w-8 h-8 text-[#FF3B30]" aria-hidden="true" />
        </div>
        <div className="font-mono text-xs uppercase tracking-[0.25em] text-[#FF3B30] mb-3">
          HTTP 500 · Runtime Exception
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white mb-4">
          System Interrupted
        </h1>
        <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-8">
          An unexpected error occurred while rendering this view. Please retry or return to the homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button type="button" onClick={reset} className="btn-primary">
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Try Again
          </button>
          <Link href="/" className="btn-outline">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}
