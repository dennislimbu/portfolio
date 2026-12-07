// ─────────────────────────────────────────────────────────────
//  PLAYER DATA: edit this file to update the whole site.
//  Anything marked TODO is a placeholder for you to fill in.
//  TypeScript checks your edits: run `npm run typecheck`.
// ─────────────────────────────────────────────────────────────

export interface Profile {
  name: string;
  role: string;
  siteUrl: string;
  githubUser: string;
  linkedin: string;
  github: string;
  /** Shows an "Email me" button when set. */
  email?: string;
  /** Path to a PDF in /public, e.g. '/Dennis-Limbu-CV.pdf'. Shows a "Download CV" button. */
  cv?: string;
  location?: string;
  openToWork: boolean;
  summary: string;
}

export interface Stat {
  label: string;
  value: string;
}

export interface Skill {
  name: string;
  /** 0–100, fills the stat bar. */
  level: number;
  /** Small tag shown next to the skill, e.g. where you used it. */
  note?: string;
}

export interface SkillGroup {
  group: string;
  items: Skill[];
}

export interface Job {
  company: string;
  role: string;
  /** e.g. '2023 – 2024'. Leave '' to hide. */
  period: string;
  kind: 'Full-time' | 'Part-time' | 'Contract' | 'Internship' | 'Volunteer';
  points: string[];
  tech: string[];
}

export interface Education {
  title: string;
  place: string;
  period: string;
  text: string;
}

export interface Activity {
  /** Matches /public/sprites/<id>.svg */
  id: string;
  label: string;
  caption: string;
  frames: number;
  /** Milliseconds per frame. */
  ms: number;
}

export const profile: Profile = {
  name: 'Dennis Limbu',
  role: 'Full Stack Developer',
  siteUrl: 'https://dennislimbu.com',
  githubUser: 'dennislimbu',
  linkedin: 'https://www.linkedin.com/in/dennis-limbu/',
  github: 'https://github.com/dennislimbu',
  email: '', // TODO
  cv: '', // TODO
  location: '', // TODO: e.g. 'London, UK'
  openToWork: true,
  summary:
    'BSc (Hons) Computing graduate and certified Full Stack Developer with experience at DXC Technology. I build accessible, user-focused web apps, from TypeScript and React front ends to the Django and PostgreSQL that power them.',
};

// Lines the hero dialog box types out.
// Click: speed up / next line. Double-click: finish the line instantly.
export const intro: string[] = [
  `Hi there! My name is ${profile.name}.`,
  "I'm a Full Stack Developer who builds accessible, user-focused web apps.",
  'I work across the stack: TypeScript, React and Next.js up front; Python, Django and PostgreSQL behind.',
  'Explore the map below to see my skills, work history and the quests (projects) I have completed!',
];

export const stats: Stat[] = [
  { label: 'CLASS', value: 'Full Stack Dev' },
  { label: 'GUILD', value: 'BSc (Hons) Computing' },
  { label: 'FOCUS', value: 'Accessible web apps' },
  { label: 'STATUS', value: profile.openToWork ? 'Open to work' : 'Questing' },
];

export const skills: SkillGroup[] = [
  {
    group: 'Front End',
    items: [
      { name: 'HTML5', level: 90 },
      { name: 'CSS3 / Tailwind', level: 85 },
      { name: 'JavaScript', level: 80 },
      { name: 'TypeScript', level: 70, note: 'Volunteer' },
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

// Work history, newest first.
export const work: Job[] = [
  {
    company: 'Volunteer project', // TODO: organisation name
    role: 'Full Stack Developer',
    period: '', // TODO
    kind: 'Volunteer',
    points: [
      // TODO: replace with what you actually built and its impact
      'Building and maintaining a full stack web app in TypeScript.',
      'Working from design to deployment alongside other volunteers.',
    ],
    tech: ['TypeScript', 'React', 'Node.js', 'Git'],
  },
  {
    company: 'DXC Technology',
    role: 'Software Developer', // TODO: your exact job title
    period: '', // TODO
    kind: 'Full-time', // TODO: or 'Internship' / 'Contract'
    points: [
      // TODO: replace with your real responsibilities and achievements
      'Developed internal web tooling for enterprise teams.',
      'Collaborated in an agile team using Git-based workflows.',
    ],
    tech: ['JavaScript', 'Python', 'SQL'],
  },
];

export const education: Education[] = [
  {
    title: 'Certified Full Stack Developer',
    place: '', // TODO: course provider
    period: '',
    text: 'Built and deployed full stack apps with Django, PostgreSQL and JavaScript, with a focus on accessibility and UX.',
  },
  {
    title: 'BSc (Hons) Computing',
    place: '', // TODO: university
    period: '',
    text: 'Software engineering, databases, web development and human–computer interaction.',
  },
];

// Repos to show first on the home page (by GitHub repo name).
export const featuredRepos: string[] = [];

// Repos to never show. Case, spaces, dashes and underscores are ignored,
// so 'DXC Onboarding System' also hides 'dxc-onboarding-system'.
export const hiddenRepos: string[] = ['dennislimbu', 'DXC Onboarding System'];

// Pixel-art "Side Quests" scenes (sprite sheets in /public/sprites).
export const activities: Activity[] = [
  { id: 'coding', label: 'Code', caption: 'Typing away on the laptop, shipping features one commit at a time.', frames: 4, ms: 220 },
  { id: 'coffee', label: 'Coffee', caption: 'Coffee break. Bugs look smaller after a refill.', frames: 4, ms: 600 },
  { id: 'running', label: 'Run', caption: 'Out for a run to clear my head (and my cache).', frames: 4, ms: 140 },
  { id: 'weights', label: 'Lift', caption: 'Lifting weights. Progressive overload, like progressive enhancement.', frames: 4, ms: 450 },
  { id: 'fishing', label: 'Fish', caption: 'Gone fishing. Patience is a debugging skill too.', frames: 4, ms: 550 },
  { id: 'cooking', label: 'Cook', caption: 'Cooking up something good: eggs today, apps tomorrow.', frames: 4, ms: 300 },
  { id: 'campfire', label: 'Camp', caption: 'Toasting marshmallows by the campfire.', frames: 4, ms: 260 },
  { id: 'sleeping', label: 'Rest', caption: 'Recharging in the tent. Even full stack devs need sleep.', frames: 4, ms: 700 },
];
