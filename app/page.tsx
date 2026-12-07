import { Hero, About, Skills, WorkHistory, FeaturedProjects, SideQuests, Contact } from '@/components/sections';
import { getGitHubUser, getRepos, languageTotals } from '@/lib/github';

// Re-generate the page at most once an hour with fresh GitHub data.
export const revalidate = 3600;

export default async function Home() {
  const [ghUser, repos] = await Promise.all([getGitHubUser(), getRepos()]);

  return (
    <>
      <Hero />
      <About ghUser={ghUser} repoCount={ghUser?.public_repos ?? repos.length} languages={languageTotals(repos)} />
      <Skills />
      <WorkHistory />
      <FeaturedProjects repos={repos.slice(0, 6)} />
      <SideQuests />
      <Contact />
    </>
  );
}
