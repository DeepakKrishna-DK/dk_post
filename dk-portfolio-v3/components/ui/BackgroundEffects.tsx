export default function BackgroundEffects() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle Blue Ambient Glow */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#00F5FF]/[0.03] blur-[120px]" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#7B2CBF]/[0.02] blur-[120px]" />

      {/* Subtle CSS-animated wireframe grid (paused under prefers-reduced-motion) */}
      <div className="absolute inset-0 opacity-[0.03] bg-grid-scroll" />
    </div>
  );
}
