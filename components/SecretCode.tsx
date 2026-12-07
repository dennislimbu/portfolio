'use client';

import { useEffect, useState } from 'react';

const CODE = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

// Enter the classic cheat code to toggle a CRT scanline filter.
export default function SecretCode() {
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (localStorage.getItem('crt') === '1') document.documentElement.classList.add('crt');
    let pos = 0;
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      pos = key === CODE[pos] ? pos + 1 : key === CODE[0] ? 1 : 0;
      if (pos === CODE.length) {
        pos = 0;
        const on = document.documentElement.classList.toggle('crt');
        localStorage.setItem('crt', on ? '1' : '0');
        setToast(on ? 'CRT MODE UNLOCKED!' : 'CRT MODE OFF');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(id);
  }, [toast]);

  return (
    <div aria-live="polite" className="fixed bottom-6 left-1/2 z-[80] -translate-x-1/2">
      {toast && <div className="pixel-box px-6 py-4 font-pixel text-xs">{toast}</div>}
    </div>
  );
}
