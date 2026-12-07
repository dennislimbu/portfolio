import { LANG_COLORS, type Repo } from '@/lib/github';
import { GitHubIcon, StarIcon } from './Icons';

const fmt = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric' });

function prettyName(name: string) {
  return name.replace(/[-_]+/g, ' ');
}

export default function ProjectCard({ repo }: { repo: Repo }) {
  return (
    <article className="pixel-box group flex flex-col p-5 transition-transform duration-150 hover:-translate-y-1">
      <div className="flex items-start justify-between gap-3">
        <h3 className="pixel-title break-words text-[0.7rem] capitalize leading-relaxed">{prettyName(repo.name)}</h3>
        {repo.stars > 0 && (
          <span className="flex shrink-0 items-center gap-1 text-gold" title={`${repo.stars} stars`}>
            <StarIcon /> {repo.stars}
          </span>
        )}
      </div>

      <p className="mt-3 flex-1">{repo.description || <span className="text-muted">No description yet.</span>}</p>

      {repo.topics.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Topics">
          {repo.topics.slice(0, 4).map((t) => (
            <li key={t} className="border-2 border-line/40 px-1.5 text-base leading-tight text-muted">
              {t}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4 flex items-center justify-between text-muted">
        {repo.language ? (
          <span className="flex items-center gap-2">
            <span
              className="inline-block size-3 border-2 border-line"
              style={{ background: LANG_COLORS[repo.language] ?? '#9aa3b8' }}
              aria-hidden="true"
            />
            {repo.language}
          </span>
        ) : (
          <span />
        )}
        <time dateTime={repo.pushedAt}>{fmt.format(new Date(repo.pushedAt))}</time>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <a href={repo.url} target="_blank" rel="noopener noreferrer" className="pixel-btn">
          <GitHubIcon /> Code
        </a>
        {repo.homepage && (
          <a href={repo.homepage} target="_blank" rel="noopener noreferrer" className="pixel-btn primary">
            ▶ Live demo
          </a>
        )}
      </div>
    </article>
  );
}
