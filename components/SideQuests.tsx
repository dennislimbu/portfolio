'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { activities, type Activity } from '@/lib/data';

export function Sprite({ id, frames, ms, alt, priority = false }: Activity & { alt: string; priority?: boolean }) {
  return (
    <div className="sprite w-full" style={{ '--frames': frames, '--ms': `${ms}ms` } as CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/sprites/${id}.svg`} alt={alt} loading={priority ? 'eager' : 'lazy'} decoding="async" />
    </div>
  );
}

// Pick an activity from the menu; cycles on its own until the visitor clicks.
export default function SideQuests() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const stageRef = useRef<HTMLElement>(null);
  const a = activities[i];

  useEffect(() => {
    if (!auto) return;
    // Only auto-cycle while the scene is on screen.
    let id: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(id);
      if (e.isIntersecting) id = setInterval(() => setI((n) => (n + 1) % activities.length), 5000);
    });
    if (stageRef.current) io.observe(stageRef.current);
    return () => {
      io.disconnect();
      clearInterval(id);
    };
  }, [auto]);

  const pick = (n: number) => {
    setAuto(false);
    setI(n);
  };

  return (
    <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-[minmax(0,640px)_auto]">
      <figure ref={stageRef} className="pixel-box overflow-hidden p-3">
        <div className="border-4 border-line">
          <Sprite key={a.id} {...a} alt={`Pixel-art Dennis: ${a.caption}`} />
        </div>
        <figcaption className="mt-3 min-h-[3.5rem] px-2 text-xl" aria-live="polite">
          {a.caption}
        </figcaption>
      </figure>

      <nav aria-label="Choose an activity" className="pixel-box h-fit p-5">
        <p className="mb-4 font-pixel text-[0.6rem] text-muted">WHAT NOW?</p>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-3 font-pixel text-[0.65rem] uppercase md:grid-cols-1">
          {activities.map((act, n) => (
            <li key={act.id}>
              <button
                type="button"
                onClick={() => pick(n)}
                aria-pressed={n === i}
                aria-current={n === i ? 'page' : undefined}
                className={`menu-item text-left hover:text-accent ${n === i ? 'text-accent' : ''}`}
              >
                {act.label}
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setAuto((v) => !v)}
          className="mt-5 font-pixel text-[0.55rem] text-muted underline-offset-4 hover:underline"
        >
          {auto ? '❚❚ Pause tour' : '▶ Auto tour'}
        </button>
      </nav>
    </div>
  );
}
