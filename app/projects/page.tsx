import type { Metadata } from 'next';
import Link from 'next/link';
import QuestBoard from '@/components/QuestBoard';
import { Section } from '@/components/sections';
import { getRepos, languageTotals } from '@/lib/github';
import { profile } from '@/lib/data';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Quests · Projects',
  description: `Projects built by ${profile.name}, pulled live from GitHub.`,
  alternates: { canonical: '/projects' },
};

export default async function ProjectsPage() {
  const repos = await getRepos();

  return (
    <Section id="all-quests" title="All" accent="Quests">
      <p className="bubble -mt-4 mb-8 max-w-2xl">
        Every public project from my{' '}
        <a href={profile.github} className="text-accent-2 underline" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        , updated automatically. Filter by language, search, or sort.
      </p>
      {repos.length ? (
        <QuestBoard repos={repos} languages={languageTotals(repos)} />
      ) : (
        <p className="pixel-box p-6">
          Couldn&apos;t reach GitHub right now. Visit{' '}
          <a href={profile.github} className="text-accent-2 underline">
            github.com/{profile.githubUser}
          </a>{' '}
          instead.
        </p>
      )}
      <div className="mt-12">
        <Link href="/" className="pixel-btn">
          ◀ Back to town
        </Link>
      </div>
    </Section>
  );
}
