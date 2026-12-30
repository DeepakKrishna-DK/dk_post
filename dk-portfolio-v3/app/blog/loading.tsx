export default function BlogLoading() {
  return (
    <div
      className="min-h-screen max-w-7xl mx-auto px-4 md:px-8 pt-32 pb-20 space-y-10"
      aria-busy="true"
      aria-label="Loading blog articles"
    >
      <div className="max-w-xl mx-auto space-y-4 text-center">
        <div className="h-6 w-40 mx-auto rounded-full bg-white/10 animate-pulse" />
        <div className="h-12 w-3/4 mx-auto rounded-xl bg-white/10 animate-pulse" />
      </div>
      <div className="h-64 rounded-2xl border border-white/10 bg-white/[0.02] animate-pulse" />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="h-72 rounded-2xl border border-white/10 bg-white/[0.02] animate-pulse"
          />
        ))}
      </div>
    </div>
  );
}
