import '@fontsource/press-start-2p/400.css';
import '@fontsource/vt323/400.css';
import './globals.css';

import { ThemeProvider } from 'next-themes';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SecretCode from '@/components/SecretCode';
import { profile } from '@/lib/data';

const title = `${profile.name} — ${profile.role}`;

export const metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: title, template: `%s · ${profile.name}` },
  description: profile.summary,
  keywords: [
    profile.name,
    'Full Stack Developer',
    'Web Developer',
    'Django',
    'PostgreSQL',
    'JavaScript',
    'React',
    'Portfolio',
  ],
  authors: [{ name: profile.name, url: profile.siteUrl }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: profile.siteUrl,
    title,
    description: profile.summary,
    siteName: profile.name,
  },
  twitter: { card: 'summary_large_image', title, description: profile.summary },
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#6cc0f0' },
    { media: '(prefers-color-scheme: dark)', color: '#070b1c' },
  ],
};

// Tells Google who you are and links your profiles together.
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.role,
  url: profile.siteUrl,
  sameAs: [profile.linkedin, profile.github],
  knowsAbout: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Python', 'Django', 'PostgreSQL', 'Accessibility'],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange={false}>
          <a
            href="#main"
            className="pixel-btn primary absolute left-2 -top-40 z-[70] focus:top-2"
          >
            Skip to content
          </a>
          <div className="exp-bar" aria-hidden="true" />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <SecretCode />
        </ThemeProvider>
      </body>
    </html>
  );
}
