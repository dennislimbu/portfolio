import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import DialogBox from './DialogBox';
import ProjectCard from './ProjectCard';
import SideQuestsBoard from './SideQuests';
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons';
import { profile, intro, stats, skills, work, education } from '@/lib/data';
import { LANG_COLORS, type GitHubUser, type LanguageCount, type Repo } from '@/lib/github';

interface SectionProps {
  id: string;
  title: string;
  accent?: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, title, accent, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`mx-auto max-w-6xl px-4 py-14 sm:py-16 ${className}`} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="sign mb-12">
        {title} {accent && <span>{accent}</span>}
      </h2>
      {children}
    </section>
  );
}

/* Day/night avatar, swapped with CSS so there's no flash on load */
export function Avatar({ size = 192, priority = false }: { size?: number; priority?: boolean }) {
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <Image
        src="/avatar-day.png"
        alt={`Pixel portrait of ${profile.name} coding`}
        width={size}
        height={size}
        unoptimized
        priority={priority}
        className="border-4 border-line dark:hidden"
      />
      <Image
        src="/avatar-night.png"
        alt={`Pixel portrait of ${profile.name} asleep at the keyboard`}
        width={size}
        height={size}
        unoptimized
        priority={priority}
        className="hidden border-4 border-line dark:block"
      />
    </div>
  );
}

export function SocialButtons({ center = false }: { center?: boolean }) {
  return (
    <div className={`flex flex-wrap gap-3 ${center ? 'justify-center' : ''}`}>
      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="pixel-btn blue">
        <LinkedInIcon /> LinkedIn
      </a>
      <a href={profile.github} target="_blank" rel="noopener noreferrer" className="pixel-btn">
        <GitHubIcon /> GitHub
      </a>
      {profile.email && (
        <a href={`mailto:${profile.email}`} className="pixel-btn primary">
          <MailIcon /> Email me
        </a>
      )}
    </div>
  );
}

/* ── Hero: a little top-down overworld map ───────────────── */

// Deterministic positions so server & client markup match.
const FIREFLIES = Array.from({ length: 14 }, (_, i) => ({
  x: (i * 37.7) % 100,
  y: 10 + ((i * 53.3) % 80),
  d: (i % 5) * 0.5,
}));

function MapDecor() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* tall grass patch, left */}
      <div className="tall-grass absolute left-0 top-0 h-[240px] w-[144px] sm:w-[288px]" />
      <div className="tall-grass absolute bottom-0 left-0 h-[96px] w-[192px] sm:w-[336px]" />
      {/* forest wall, right */}
      <div className="forest absolute right-0 top-0 h-full w-[96px] md:w-[192px]" />
      {/* sandy clearing */}
      <div className="sand absolute left-[40%] top-0 hidden h-[144px] w-[288px] rounded-b-[24px] md:block" />
      {/* rocky ledge */}
      <div className="ledge absolute left-[24%] right-[220px] top-[168px] hidden md:block" />
      {/* Dennis wandering the route */}
      <div className="patrol absolute left-[24%] right-[220px] top-[196px] hidden md:block">
        <div className="walker">
          <div className="sprite" style={{ '--frames': 4, '--ms': '160ms', '--ar': '16 / 20' } as CSSProperties}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/sprites/walk.svg" alt="" />
          </div>
        </div>
      </div>
      {/* fireflies at night */}
      <div className="hidden dark:block">
        {FIREFLIES.map((f, i) => (
          <span
            key={i}
            className="firefly absolute size-[6px] bg-[#f8e070] shadow-[0_0_8px_#f8e070]"
            style={{ left: `${f.x}%`, top: `${f.y}%`, animationDelay: `${f.d}s` }}
          />
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section aria-label="Introduction">
      <div className="treeline double hidden sm:block" aria-hidden="true" />
      <div className="treeline sm:hidden" aria-hidden="true" />
      <div className="relative">
        <MapDecor />
        <div className="relative mx-auto flex min-h-[560px] max-w-6xl flex-col justify-between gap-10 px-4 pb-10 pt-6">
          {/* Location banner */}
          <div className="pixel-box self-start px-5 py-4 sm:ml-[120px]">
            <p className="font-pixel text-[0.6rem] uppercase tracking-widest text-accent">{profile.role}</p>
            <h1 className="pixel-title mt-2 text-xl sm:text-3xl">{profile.name}</h1>
          </div>

          <div className="flex flex-col gap-5 md:mr-[180px]">
            <DialogBox lines={intro} speaker={profile.name.split(' ')[0]} portrait={<Avatar size={112} priority />} />
            <div className="flex flex-wrap gap-3">
              <Link href="/projects" className="pixel-btn primary">
                ▶ View quests
              </Link>
              <a href="#work" className="pixel-btn">
                Work history
              </a>
              <a href="#contact" className="pixel-btn">
                Team up
              </a>
              {profile.cv && (
                <a href={profile.cv} className="pixel-btn" download>
                  Download CV
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="treeline" aria-hidden="true" />
    </section>
  );
}

/* ── About / Player card ──────────────────────────────────── */
interface AboutProps {
  ghUser: GitHubUser | null;
  repoCount: number;
  languages: LanguageCount[];
}

export function About({ ghUser, repoCount, languages }: AboutProps) {
  const since = ghUser?.created_at ? new Date(ghUser.created_at).getFullYear() : null;
  const top = languages.slice(0, 5);
  const total = top.reduce((n, l) => n + l.count, 0) || 1;

  return (
    <Section id="about" title="Player" accent="Card">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
        <article className="pixel-box p-6 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row">
            <Avatar size={128} />
            <div className="flex-1">
              <h3 className="pixel-title text-sm sm:text-base">{profile.name.toUpperCase()}</h3>
              <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
                {stats.map((s) => (
                  <div key={s.label} className="contents">
                    <dt className="font-pixel text-[0.6rem] leading-7 text-muted">{s.label}</dt>
                    <dd>{s.value}</dd>
                  </div>
                ))}
                {profile.location && (
                  <div className="contents">
                    <dt className="font-pixel text-[0.6rem] leading-7 text-muted">HOME</dt>
                    <dd>{profile.location}</dd>
                  </div>
                )}
              </dl>
            </div>
          </div>
          <p className="mt-6 border-t-4 border-dotted border-line/30 pt-5">{profile.summary}</p>
          <div className="mt-6">
            <SocialButtons />
          </div>
        </article>

        <div className="flex flex-col gap-8">
          <div className="grid grid-cols-3 gap-4 text-center">
            {[
              { k: 'REPOS', v: repoCount || '—' },
              { k: 'LANGS', v: languages.length || '—' },
              { k: 'SINCE', v: since ?? '—' },
            ].map((s) => (
              <div key={s.k} className="pixel-box px-2 py-5">
                <div className="pixel-title text-lg text-accent sm:text-2xl">{s.v}</div>
                <div className="mt-2 font-pixel text-[0.55rem] text-muted">{s.k}</div>
              </div>
            ))}
          </div>

          <div className="pixel-box p-6">
            <h3 className="font-pixel text-[0.7rem] uppercase">Type chart · GitHub languages</h3>
            {top.length ? (
              <>
                <div className="mt-5 flex h-5 overflow-hidden border-4 border-line" aria-hidden="true">
                  {top.map((l) => (
                    <span
                      key={l.name}
                      style={{ width: `${(l.count / total) * 100}%`, background: LANG_COLORS[l.name] ?? '#9aa3b8' }}
                    />
                  ))}
                </div>
                <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1">
                  {top.map((l) => (
                    <li key={l.name} className="flex items-center gap-2">
                      <span
                        className="inline-block size-3 border-2 border-line"
                        style={{ background: LANG_COLORS[l.name] ?? '#9aa3b8' }}
                        aria-hidden="true"
                      />
                      {l.name} <span className="text-muted">×{l.count}</span>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="mt-4 text-muted">Language data loads from GitHub once the site is deployed.</p>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ── Skills ───────────────────────────────────────────────── */
export function Skills() {
  return (
    <Section id="skills" title="Skill" accent="Tree">
      <div className="grid gap-6 md:grid-cols-3">
        {skills.map((g) => (
          <article key={g.group} className="pixel-box p-6">
            <h3 className="font-pixel text-[0.7rem] uppercase text-accent">{g.group}</h3>
            <ul className="mt-5 flex flex-col gap-4">
              {g.items.map((s) => (
                <li key={s.name}>
                  <div className="flex items-baseline justify-between gap-2">
                    <span>
                      {s.name}
                      {s.note && (
                        <span className="ml-2 border-2 border-accent-2 px-1 align-middle font-pixel text-[0.45rem] uppercase text-accent-2">
                          {s.note}
                        </span>
                      )}
                    </span>
                    <span className="shrink-0 font-pixel text-[0.55rem] text-muted">LV {Math.round(s.level / 2)}</span>
                  </div>
                  <div
                    className="stat-bar mt-1"
                    role="meter"
                    aria-label={`${s.name} proficiency`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={s.level}
                  >
                    <i className={s.level < 60 ? 'mid' : ''} style={{ '--w': `${s.level}%` } as CSSProperties} />
                  </div>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}

/* ── Work history ─────────────────────────────────────────── */
export function WorkHistory() {
  return (
    <Section id="work" title="Work" accent="History">
      <ol className="relative ml-3 border-l-4 border-dashed border-line/50 pl-8">
        {work.map((job) => (
          <li key={`${job.company}-${job.role}`} className="relative mb-8 last:mb-0">
            <span
              className="absolute -left-[2.65rem] top-5 grid size-7 place-items-center border-4 border-line bg-accent font-pixel text-[0.5rem] text-accent-ink"
              aria-hidden="true"
            >
              <span className="size-2 bg-accent-ink" />
            </span>
            <article className="pixel-box p-5 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="pixel-title text-[0.75rem] sm:text-sm">{job.role}</h3>
                  <p className="mt-1 text-2xl text-accent-2">{job.company}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span
                    className={`border-2 px-2 py-0.5 font-pixel text-[0.5rem] uppercase ${
                      job.kind === 'Volunteer' ? 'border-accent-2 text-accent-2' : 'border-accent text-accent'
                    }`}
                  >
                    {job.kind}
                  </span>
                  {job.period && <span className="font-pixel text-[0.55rem] text-muted">{job.period}</span>}
                </div>
              </div>
              <ul className="mt-4 flex flex-col gap-1.5">
                {job.points.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <span className="text-accent" aria-hidden="true">
                      ▸
                    </span>
                    {pt}
                  </li>
                ))}
              </ul>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tech used">
                {job.tech.map((t) => (
                  <li key={t} className="border-2 border-line/40 px-2 text-lg leading-tight">
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>

      <h3 className="bubble mt-14 font-pixel text-[0.65rem] uppercase">Training</h3>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {education.map((e) => (
          <article key={e.title} className="pixel-box p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="pixel-title text-[0.65rem]">{e.title}</h4>
              {e.period && <span className="font-pixel text-[0.55rem] text-muted">{e.period}</span>}
            </div>
            {e.place && <p className="text-muted">{e.place}</p>}
            <p className="mt-2">{e.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

/* ── Featured quests ─────────────────────────────────────── */
export function FeaturedProjects({ repos }: { repos: Repo[] }) {
  return (
    <Section id="quests" title="Quest" accent="Log">
      {repos.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((r) => (
            <ProjectCard key={r.name} repo={r} />
          ))}
        </div>
      ) : (
        <p className="pixel-box p-6">
          Quests load live from GitHub. Meanwhile, see them at{' '}
          <a className="text-accent-2 underline" href={profile.github}>
            github.com/{profile.githubUser}
          </a>
          .
        </p>
      )}
      <div className="mt-10 text-center">
        <Link href="/projects" className="pixel-btn primary">
          ▶ See all quests
        </Link>
      </div>
    </Section>
  );
}

/* ── Side quests (pixel animations) ──────────────────────── */
export function SideQuests() {
  return (
    <Section id="side-quests" title="Side" accent="Quests">
      <p className="bubble -mt-4 mb-8">When I&apos;m not coding, you&apos;ll find me doing one of these.</p>
      <SideQuestsBoard />
    </Section>
  );
}

/* ── Contact ─────────────────────────────────────────────── */
export function Contact() {
  return (
    <Section id="contact" title="Join my" accent="Party">
      <div className="pixel-box mx-auto max-w-3xl p-8 text-center sm:p-10">
        <p className="text-2xl sm:text-3xl">
          {profile.openToWork
            ? "I'm open to new roles and freelance work. Want to build something together?"
            : 'Want to build something together?'}
        </p>
        <p className="mt-3 text-muted">The fastest way to reach me is LinkedIn. My code lives on GitHub.</p>
        <div className="mt-8">
          <SocialButtons center />
        </div>
      </div>
    </Section>
  );
}
