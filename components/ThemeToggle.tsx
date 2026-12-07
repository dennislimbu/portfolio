'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

// 8×8 pixel icons drawn as SVG rects so they stay crisp at any size.
const SUN = ['..X..X..', '...XX...', 'X.XXXX.X', '.XXXXXX.', '.XXXXXX.', 'X.XXXX.X', '...XX...', '..X..X..'];
const MOON = ['...XXX..', '..XX....', '.XX.....', '.XX.....', '.XX.....', '.XXX...X', '..XXXXX.', '...XXX..'];

function PixelIcon({ rows, color }: { rows: string[]; color: string }) {
  return (
    <svg viewBox="0 0 8 8" width="16" height="16" shapeRendering="crispEdges" aria-hidden="true">
      {rows.flatMap((row, y) =>
        [...row].map((c, x) => (c === 'X' ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={color} /> : null)),
      )}
    </svg>
  );
}

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const night = mounted && resolvedTheme === 'dark';
  return (
    <button
      type="button"
      className="pixel-btn"
      onClick={() => setTheme(night ? 'light' : 'dark')}
      aria-label={night ? 'Switch to day mode' : 'Switch to night mode'}
      title={night ? 'Switch to day mode' : 'Switch to night mode'}
    >
      {/* Render a stable placeholder until mounted to avoid a hydration flash */}
      <span className="inline-flex w-4" style={{ visibility: mounted ? 'visible' : 'hidden' }}>
        {night ? <PixelIcon rows={MOON} color="#f8c050" /> : <PixelIcon rows={SUN} color="#e8a820" />}
      </span>
      <span className="hidden sm:inline">{night ? 'Night' : 'Day'}</span>
    </button>
  );
}
