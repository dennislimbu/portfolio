'use client';

import { useMemo, useState } from 'react';
import ProjectCard from './ProjectCard';
import type { LanguageCount, Repo } from '@/lib/github';

type SortKey = 'recent' | 'stars' | 'name';

const SORTS: Record<SortKey, { label: string; fn: (a: Repo, b: Repo) => number }> = {
  recent: { label: 'Recent', fn: (a, b) => Date.parse(b.pushedAt) - Date.parse(a.pushedAt) },
  stars: { label: 'Stars', fn: (a, b) => b.stars - a.stars },
  name: { label: 'A–Z', fn: (a, b) => a.name.localeCompare(b.name) },
};

export default function QuestBoard({ repos, languages }: { repos: Repo[]; languages: LanguageCount[] }) {
  const [lang, setLang] = useState('All');
  const [sort, setSort] = useState<SortKey>('recent');
  const [q, setQ] = useState('');

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return repos
      .filter((r) => lang === 'All' || r.language === lang)
      .filter(
        (r) =>
          !term ||
          r.name.toLowerCase().includes(term) ||
          (r.description || '').toLowerCase().includes(term) ||
          r.topics.some((t) => t.includes(term)),
      )
      .sort(SORTS[sort].fn);
  }, [repos, lang, sort, q]);

  return (
    <>
      <div className="pixel-box mb-10 flex flex-col gap-5 p-5">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by language">
          <span className="mr-2 font-pixel text-[0.6rem] text-muted">TYPE</span>
          {['All', ...languages.map((l) => l.name)].map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLang(l)}
              aria-pressed={lang === l}
              className={`pixel-btn ${lang === l ? 'primary' : ''}`}
            >
              {l}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <label className="flex flex-1 items-center gap-3">
            <span className="font-pixel text-[0.6rem] text-muted">SEARCH</span>
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="name, topic…"
              className="min-w-0 flex-1 border-4 border-line bg-box px-3 py-1 text-xl outline-none focus:border-accent"
            />
          </label>
          <div className="flex items-center gap-2" role="group" aria-label="Sort">
            <span className="font-pixel text-[0.6rem] text-muted">SORT</span>
            {(Object.entries(SORTS) as [SortKey, (typeof SORTS)[SortKey]][]).map(([k, s]) => (
              <button
                key={k}
                type="button"
                onClick={() => setSort(k)}
                aria-pressed={sort === k}
                className={`pixel-btn ${sort === k ? 'blue' : ''}`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="bubble mb-6 font-pixel text-[0.6rem]" aria-live="polite">
        {list.length} QUEST{list.length === 1 ? '' : 'S'} FOUND
      </p>

      {list.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((r) => (
            <ProjectCard key={r.name} repo={r} />
          ))}
        </div>
      ) : (
        <p className="pixel-box p-6">No quests match. Try another type or search.</p>
      )}
    </>
  );
}
