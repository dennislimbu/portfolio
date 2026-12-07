import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { profile } from '@/lib/data';

// The preview card shown when your link is shared on LinkedIn, Slack, etc.
export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OgImage() {
  const font = await readFile(
    join(process.cwd(), 'node_modules/@fontsource/press-start-2p/files/press-start-2p-latin-400-normal.woff'),
  );
  const host = new URL(profile.siteUrl).host;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'linear-gradient(to bottom, #6cc0f0, #c8ecfc)',
          fontFamily: 'Pixel',
        }}
      >
        <div style={{ display: 'flex', padding: '64px 72px 0' }}>
          <div style={{ display: 'flex', width: '100%', background: '#3a4256', borderRadius: 24, padding: 10 }}>
            <div style={{ display: 'flex', width: '100%', background: '#fcfbf5', borderRadius: 16, padding: 8 }}>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  width: '100%',
                  border: '6px solid #f08850',
                  borderRadius: 12,
                  padding: '44px 52px',
                }}
              >
                <div style={{ fontSize: 26, color: '#d8503a' }}>{profile.role.toUpperCase()}</div>
                <div style={{ fontSize: 64, color: '#262c3a', marginTop: 28 }}>{profile.name}</div>
                <div style={{ fontSize: 20, color: '#586074', marginTop: 36, lineHeight: 1.6 }}>
                  HTML / CSS / JS / React / Django / PostgreSQL
                </div>
                <div style={{ fontSize: 22, color: '#2f6fc0', marginTop: 28 }}>{`> ${host}`}</div>
              </div>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', height: 72, background: '#5cb43c', borderTop: '10px solid #2f7a1e' }} />
      </div>
    ),
    { ...size, fonts: [{ name: 'Pixel', data: font, style: 'normal', weight: 400 }] },
  );
}
