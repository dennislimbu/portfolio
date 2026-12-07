'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import ThemeToggle from './ThemeToggle';

interface NavLink {
  href: string;
  label: string;
}

const links: NavLink[] = [
  { href: '/#about', label: 'About' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#work', label: 'Work' },
  { href: '/projects', label: 'Quests' },
  { href: '/#contact', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu on navigation and on Escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b-4 border-line bg-box/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="pixel-title text-xs sm:text-sm" aria-label="Home">
          <span className="text-accent">DENNIS</span>.DEV
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-6 font-pixel text-[0.65rem] uppercase">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="menu-item hover:text-accent"
                  aria-current={pathname === l.href ? 'page' : undefined}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            className="pixel-btn md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {/* Mobile: in-game style start menu */}
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="pixel-box absolute right-3 top-full mt-2 w-56 p-5 md:hidden"
        >
          <ul className="flex flex-col gap-4 font-pixel text-xs uppercase">
            {[{ href: '/', label: 'Home' }, ...links].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="menu-item block" onClick={() => setOpen(false)}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
