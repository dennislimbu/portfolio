// Pure SVG/CSS scenery: drifting clouds by day, twinkling stars & moon by night.
// No images, no JS — costs almost nothing to render.

function Cloud({ className, style }) {
  return (
    <svg
      viewBox="0 0 16 7"
      className={`cloud absolute ${className}`}
      style={style}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path fill="#fff" d="M4 1h3v-1h3v1h1v1h2v1h1v1h1v2h-16v-2h1v-1h2v-1h1z" />
      <path fill="#d8eef8" d="M0 6h16v1h-16z" />
    </svg>
  );
}

// Deterministic "random" star positions so server & client markup match.
const STARS = Array.from({ length: 40 }, (_, i) => ({
  x: (i * 37.7) % 100,
  y: (i * 53.3) % 70,
  d: (i % 5) * 0.45,
  s: i % 7 === 0 ? 4 : 2,
}));

export default function Scenery() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Day */}
      <div className="dark:hidden">
        <Cloud className="top-[10%] w-28" style={{ animationDuration: '70s', animationDelay: '-10s' }} />
        <Cloud className="top-[24%] w-44" style={{ animationDuration: '95s', animationDelay: '-55s' }} />
        <Cloud className="top-[44%] w-20 opacity-80" style={{ animationDuration: '60s', animationDelay: '-30s' }} />
        <Cloud className="top-[6%] w-16 opacity-70" style={{ animationDuration: '85s', animationDelay: '-70s' }} />
      </div>

      {/* Night */}
      <div className="hidden dark:block">
        {STARS.map((s, i) => (
          <span
            key={i}
            className="star absolute bg-white"
            style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, animationDelay: `${s.d}s` }}
          />
        ))}
        <svg viewBox="0 0 10 10" className="absolute right-[8%] top-[10%] w-16" shapeRendering="crispEdges">
          <path fill="#f8e8a8" d="M3 0h4v1h2v2h1v4h-1v2h-2v1h-4v-1h-2v-2h-1v-4h1v-2h2z" />
          <path fill="#e0cc80" d="M3 3h2v2h-2zM6 6h1v1h-1zM6 2h1v1h-1z" />
        </svg>
      </div>
    </div>
  );
}
