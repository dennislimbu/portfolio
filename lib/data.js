// ─────────────────────────────────────────────────────────────
//  PLAYER DATA — edit this file to update the whole site.
//  Anything marked TODO is a placeholder for you to fill in.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Dennis Limbu',
  role: 'Full Stack Developer',
  siteUrl: 'https://dennislimbu.com',
  githubUser: 'dennislimbu',
  linkedin: 'https://www.linkedin.com/in/dennis-limbu/',
  github: 'https://github.com/dennislimbu',
  email: '', // TODO: e.g. 'hello@dennislimbu.com' — the Email button only shows when set
  cv: '', // TODO: put your CV in /public (e.g. /public/Dennis-Limbu-CV.pdf) and set '/Dennis-Limbu-CV.pdf'
  location: '', // TODO: e.g. 'London, UK'
  openToWork: true,
  summary:
    "BSc (Hons) Computing graduate and certified Full Stack Developer. I build accessible, user-focused web apps — from pixel-perfect front ends to the Django and PostgreSQL that power them.",
};

// Lines the hero dialog box types out. Click / press Enter to advance.
export const intro = [
  `Hi there! My name is ${profile.name}.`,
  "I'm a Full Stack Developer who builds accessible, user-focused web apps.",
  'I work across the stack: HTML, CSS, JavaScript and React up front; Python, Django and PostgreSQL behind.',
  'Scroll down to see my skills and the quests (projects) I have completed!',
];

// Shown on the Player Card. Keep values short.
export const stats = [
  { label: 'CLASS', value: 'Full Stack Dev' },
  { label: 'GUILD', value: 'BSc (Hons) Computing' }, // TODO: add your university name if you like
  { label: 'FOCUS', value: 'Accessible web apps' },
  { label: 'STATUS', value: profile.openToWork ? 'Open to work' : 'Questing' },
];

// level is 0–100 and fills the stat bar. Be honest; recruiters check!
export const skills = [
  {
    group: 'Front End',
    items: [
      { name: 'HTML5', level: 90 },
      { name: 'CSS3 / Tailwind', level: 85 },
      { name: 'JavaScript', level: 80 },
      { name: 'React / Next.js', level: 70 },
    ],
  },
  {
    group: 'Back End',
    items: [
      { name: 'Python', level: 75 },
      { name: 'Django', level: 75 },
      { name: 'REST APIs', level: 70 },
    ],
  },
  {
    group: 'Data & Tools',
    items: [
      { name: 'PostgreSQL', level: 70 },
      { name: 'Git & GitHub', level: 80 },
      { name: 'Accessibility (WCAG)', level: 75 },
    ],
  },
];

// Your timeline, newest first. year can be '' if you'd rather not show it.
export const journey = [
  {
    year: '', // TODO
    title: 'Certified Full Stack Developer',
    place: '', // TODO: course provider
    text: 'Built and deployed full stack apps with Django, PostgreSQL and JavaScript, with a focus on accessibility and UX.',
  },
  {
    year: '', // TODO
    title: 'BSc (Hons) Computing',
    place: '', // TODO: university
    text: 'Software engineering, databases, web development and human–computer interaction.',
  },
];

// Repos to show first on the home page (by GitHub repo name).
// Leave empty to show your most recently updated repos.
export const featuredRepos = [];

// Repos to never show (e.g. 'dennislimbu' profile README repo).
export const hiddenRepos = ['dennislimbu'];
