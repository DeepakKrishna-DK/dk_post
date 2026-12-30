import Link from "next/link";
import { ShieldAlert, ArrowLeft, Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="min-h-screen flex items-center justify-center px-6 py-24 relative"
    >
      <div className="card max-w-lg w-full p-8 sm:p-12 text-center border border-[#00F5FF]/20">
        <div className="mx-auto w-16 h-16 rounded-2xl bg-[#00F5FF]/10 border border-[#00F5FF]/30 flex items-center justify-center mb-6">
          <ShieldAlert className="w-8 h-8 text-[#00F5FF]" aria-hidden="true" />
        </div>
        <div className="font-mono text-xs uppercase tracking-[0.25em] text-[#00F5FF] mb-3">
          HTTP 404 · Route Not Found
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white mb-4">
          Signal Lost
        </h1>
        <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-8">
          The page or resource you requested does not exist or has been relocated.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/" className="btn-primary">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Return Home
          </Link>
          <Link href="/blog" className="btn-outline">
            <Terminal className="w-4 h-4" aria-hidden="true" />
            Read Blog
          </Link>
        </div>
      </div>
    </main>
  );
}
