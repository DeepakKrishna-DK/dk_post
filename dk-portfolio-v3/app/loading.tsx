export default function Loading() {
  return (
    <div
      className="min-h-screen flex flex-col justify-center max-w-6xl mx-auto px-6 py-24 gap-8"
      aria-busy="true"
      aria-label="Loading page content"
    >
      <div className="h-6 w-48 rounded-full bg-white/10 animate-pulse" />
      <div className="h-16 w-3/4 rounded-2xl bg-white/10 animate-pulse" />
      <div className="h-6 w-2/3 rounded-lg bg-white/5 animate-pulse" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="h-56 rounded-2xl border border-white/10 bg-white/[0.02] animate-pulse"
          />
        ))}
      </div>
    </div>
  );
}
