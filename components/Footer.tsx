import { profile } from '@/lib/data';
import { GitHubIcon, LinkedInIcon } from './Icons';

export default function Footer() {
  return (
    <footer className="border-t-4 border-line bg-bg-alt">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row">
        <p className="font-pixel text-[0.6rem] leading-relaxed text-muted">
          © {new Date().getFullYear()} {profile.name.toUpperCase()} · BUILT WITH NEXT.JS
        </p>
        <div className="flex items-center gap-5">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-accent">
            <LinkedInIcon width="22" height="22" />
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-accent">
            <GitHubIcon width="22" height="22" />
          </a>
          <a href="#main" className="font-pixel text-[0.6rem] hover:text-accent">
            ▲ TOP
          </a>
        </div>
      </div>
      <p className="pb-6 text-center font-pixel text-[0.5rem] text-muted/70">
        PSST… TRY ↑ ↑ ↓ ↓ ← → ← → B A
      </p>
    </footer>
  );
}
