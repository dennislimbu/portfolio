'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

// A handheld-RPG style text box that types out each line.
// Click, Enter or Space: finish the current line, then go to the next.
export default function DialogBox({ lines, speaker }) {
  const [page, setPage] = useState(0);
  const [shown, setShown] = useState(0);
  const reduced = useRef(false);
  const text = lines[page];
  const done = shown >= text.length;
  const last = page === lines.length - 1;

  useEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  useEffect(() => {
    if (reduced.current) {
      setShown(text.length);
      return;
    }
    setShown(0);
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setShown(i);
      if (i >= text.length) clearInterval(id);
    }, 28);
    return () => clearInterval(id);
  }, [text]);

  const advance = useCallback(() => {
    if (!done) setShown(text.length);
    else setPage((p) => (last ? 0 : p + 1));
  }, [done, last, text.length]);

  return (
    <div className="pixel-box w-full p-5 sm:p-6">
      {speaker && (
        <div className="pixel-box absolute -top-6 left-5 px-3 py-1.5 font-pixel text-[0.6rem] uppercase">
          {speaker}
        </div>
      )}
      <button
        type="button"
        onClick={advance}
        className="block min-h-[5.5rem] w-full cursor-pointer text-left text-2xl leading-snug sm:text-[1.65rem]"
        aria-label={done ? (last ? 'Restart introduction' : 'Next line') : 'Show full line'}
      >
        {/* Full text for screen readers & SEO; animated copy is visual only */}
        <span className="sr-only" aria-live="polite">
          {text}
        </span>
        <span aria-hidden="true">
          {text.slice(0, shown)}
          <span className="invisible">{text.slice(shown)}</span>
        </span>
      </button>
      <div className="mt-2 flex items-center justify-between font-pixel text-[0.55rem] text-muted" aria-hidden="true">
        <span>
          {page + 1}/{lines.length}
        </span>
        <span className={`text-accent ${done ? 'blink' : 'opacity-0'}`}>{last ? '↺' : '▼'}</span>
      </div>
    </div>
  );
}
