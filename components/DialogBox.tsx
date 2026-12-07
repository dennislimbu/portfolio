'use client';

import { useEffect, useState, type MouseEvent, type ReactNode } from 'react';

interface DialogBoxProps {
  lines: string[];
  speaker?: string;
  /** Shown to the left of the text, like a talking portrait. */
  portrait?: ReactNode;
}

const SLOW_MS = 32;
const FAST_MS = 6;

/**
 * Handheld-RPG style text box that types out each line.
 *  - Click while typing: speed up.   Click when done: next line.
 *  - Double-click: finish the current line instantly.
 *  - Enter / Space (keyboard): finish the line, then next line.
 */
export default function DialogBox({ lines, speaker, portrait }: DialogBoxProps) {
  const [page, setPage] = useState(0);
  const [shown, setShown] = useState(0);
  const [fast, setFast] = useState(false);
  const [reduced, setReduced] = useState(false);

  const text = lines[page];
  const done = shown >= text.length;
  const last = page === lines.length - 1;

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  // New line: start typing from the beginning at normal speed.
  useEffect(() => {
    setShown(reduced ? text.length : 0);
    setFast(false);
  }, [text, reduced]);

  // Type one character at a time.
  useEffect(() => {
    if (done) return;
    const id = setTimeout(() => setShown((s) => s + 1), fast ? FAST_MS : SLOW_MS);
    return () => clearTimeout(id);
  }, [shown, done, fast]);

  const onClick = (e: MouseEvent<HTMLButtonElement>) => {
    // e.detail: 0 = keyboard, 1 = single click, 2+ = double click
    if (e.detail >= 2) {
      setShown(text.length);
      return;
    }
    if (!done) {
      if (e.detail === 0) setShown(text.length);
      else setFast(true);
      return;
    }
    setPage((p) => (last ? 0 : p + 1));
  };

  return (
    <div className="pixel-box w-full p-4 sm:p-5">
      {speaker && (
        <div className="pixel-box absolute -top-7 left-4 px-3 py-1.5 font-pixel text-[0.6rem] uppercase">
          {speaker}
        </div>
      )}
      <div className="flex items-start gap-4">
        {portrait && <div className="hidden shrink-0 sm:block">{portrait}</div>}
        <div className="min-w-0 flex-1">
          <button
            type="button"
            onClick={onClick}
            className="block min-h-[5.5rem] w-full cursor-pointer select-none text-left text-2xl leading-snug sm:text-[1.65rem]"
            aria-label={done ? (last ? 'Restart introduction' : 'Next line') : 'Finish line'}
          >
            {/* Full text for screen readers & search engines; the animated copy is visual only */}
            <span className="sr-only" aria-live="polite">
              {text}
            </span>
            <span aria-hidden="true">
              {text.slice(0, shown)}
              <span className="invisible">{text.slice(shown)}</span>
            </span>
          </button>
          <div className="mt-2 flex items-center justify-between gap-3 font-pixel text-[0.5rem] text-muted" aria-hidden="true">
            <span>
              {page + 1}/{lines.length}
              <span className="ml-3 hidden sm:inline">CLICK: NEXT · DOUBLE-CLICK: SKIP</span>
            </span>
            <span className={`text-xs text-accent ${done ? 'blink' : 'opacity-0'}`}>{last ? '↺' : '▼'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
