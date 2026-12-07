import Image from 'next/image';
import Link from 'next/link';
import Scenery from './Scenery';
import DialogBox from './DialogBox';
import ProjectCard from './ProjectCard';
import SideQuestsBoard from './SideQuests';
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons';
import { profile, intro, stats, skills, journey } from '@/lib/data';
import { LANG_COLORS } from '@/lib/github';

export function Section({ id, title, accent, children, className = '' }) {
  return (
    <section id={id} className={`mx-auto max-w-6xl px-4 py-16 sm:py-20 ${className}`} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="sign mb-10">
        {title} {accent && <span>{accent}</span>}
      </h2>
      {children}
    </section>
  );
}

/* Day/night avatar, swapped with CSS so there's no flash on load */
export function Avatar({ size = 192, priority = false }) {
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <Image
        src="/avatar-day.png"
        alt={`Pixel portrait of ${profile.name} coding`}
        width={size}
        height={size}
        unoptimized
        priority={priority}
        className="pixelated border-4 border-line dark:hidden"
      />
      <Image
        src="/avatar-night.png"
        alt={`Pixel portrait of ${profile.name} asleep at the keyboard`}
        width={size}
        height={size}
        unoptimized
        priority={priority}
        className="pixelated hidden border-4 border-line dark:block"
      />
    </div>
  );
}

export function SocialButtons({ size = 'md' }) {
  return (
    <div className={`flex flex-wrap gap-3 ${size === 'lg' ? 'justify-center' : ''}`}>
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

/* ── Hero ──────────────────────────────────────────────────── */
export function Hero() {
  return (
    <section className="sky relative overflow-hidden" aria-label="Introduction">
      <Scenery />
      <div className="relative mx-auto grid max-w-6xl items-end gap-10 px-4 pb-20 pt-14 sm:pt-20 md:grid-cols-[auto_1fr] md:gap-14">
        <div className="bob mx-auto md:mx-0">
          <Avatar size={224} priority />
        </div>
        <div className="flex flex-col gap-8">
          <div>
            <p className="font-pixel text-[0.65rem] uppercase tracking-widest text-[#14324a] dark:text-gold">
              {profile.role}
            </p>
            <h1 className="pixel-title mt-3 text-2xl text-[#0d2236] sm:text-4xl dark:text-white">
              {profile.name}
            </h1>
          </div>
          <DialogBox lines={intro} speaker={profile.name.split(' ')[0]} />
          <div className="flex flex-wrap gap-3">
            <Link href="/projects" className="pixel-btn primary">
              ▶ View quests
            </Link>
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
      <div className="tuft relative" aria-hidden="true" />
      <div className="grass relative" aria-hidden="true" />
    </section>
  );
}

/* ── About / Player card ──────────────────────────────────── */
export function About({ ghUser, repoCount, languages }) {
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
              { k: 'SINCE', v: since || '—' },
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
                      style={{ width: `${(l.count / total) * 100}%`, background: LANG_COLORS[l.name] || '#9aa3b8' }}
                    />
                  ))}
                </div>
                <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1">
                  {top.map((l) => (
                    <li key={l.name} className="flex items-center gap-2">
                      <span
                        className="inline-block size-3 border-2 border-line"
                        style={{ background: LANG_COLORS[l.name] || '#9aa3b8' }}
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
    <Section id="skills" title="Skill" accent="Tree" className="scroll-mt-16">
      <div className="grid gap-6 md:grid-cols-3">
        {skills.map((g) => (
          <article key={g.group} className="pixel-box p-6">
            <h3 className="font-pixel text-[0.7rem] uppercase text-accent">{g.group}</h3>
            <ul className="mt-5 flex flex-col gap-4">
              {g.items.map((s) => (
                <li key={s.name}>
                  <div className="flex items-baseline justify-between">
                    <span>{s.name}</span>
                    <span className="font-pixel text-[0.55rem] text-muted">LV {Math.round(s.level / 2)}</span>
                  </div>
                  <div
                    className="stat-bar mt-1"
                    role="meter"
                    aria-label={`${s.name} proficiency`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={s.level}
                  >
                    <i className={s.level < 60 ? 'mid' : ''} style={{ '--w': `${s.level}%` }} />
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

/* ── Journey ──────────────────────────────────────────────── */
export function Journey() {
  return (
    <Section id="journey" title="The" accent="Journey">
      <ol className="relative ml-3 border-l-4 border-dashed border-line/40 pl-8">
        {journey.map((j, i) => (
          <li key={j.title} className="relative mb-8 last:mb-0">
            <span
              className="absolute -left-[2.6rem] top-4 grid size-7 place-items-center border-4 border-line bg-accent font-pixel text-[0.5rem] text-accent-ink"
              aria-hidden="true"
            >
              {journey.length - i}
            </span>
            <article className="pixel-box p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="pixel-title text-[0.7rem] sm:text-xs">{j.title}</h3>
                {j.year && <span className="font-pixel text-[0.6rem] text-accent">{j.year}</span>}
              </div>
              {j.place && <p className="text-muted">{j.place}</p>}
              <p className="mt-2">{j.text}</p>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* ── Featured quests ─────────────────────────────────────── */
export function FeaturedProjects({ repos }) {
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
      <p className="-mt-4 mb-8 max-w-2xl text-muted">When I&apos;m not coding, you&apos;ll find me doing one of these.</p>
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
          <SocialButtons size="lg" />
        </div>
      </div>
    </Section>
  );
}
