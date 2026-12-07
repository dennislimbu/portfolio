# Dennis Limbu: Portfolio

A retro handheld-RPG-styled developer portfolio built with **Next.js 15** and **Tailwind CSS 4**.

- Day / night mode (follows your system setting, toggle in the header)
- Typewriter dialog intro, Player Card, Skill Tree stat bars, Quest Log, Journey timeline
- Projects pulled live from GitHub (cached hourly, no client-side API calls)
- Filter / search / sort on `/projects`
- SEO: metadata, Open Graph preview image, JSON-LD, sitemap, robots
- Accessible: keyboard friendly, skip link, respects reduced motion
- Secret: type ↑ ↑ ↓ ↓ ← → ← → B A for CRT mode

## Editing content

Everything about you lives in **`lib/data.js`**: name, links, skills, journey, featured repos.
Fill in the `TODO`s (email, CV, location, dates).

To show a CV button, drop the PDF in `public/` and set `cv: '/your-file.pdf'`.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Optional environment variables

| Name | Purpose |
| --- | --- |
| `GITHUB_TOKEN` | Raises the GitHub API rate limit (read-only, no scopes needed) |
| `GITHUB_API_URL` | Point at a mock API for offline development |
