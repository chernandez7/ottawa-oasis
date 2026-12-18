import { ImageResponse } from 'next/og';
import { siteConfig } from '@/lib/site';

export const alt = siteConfig.ogImageAlt;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export const dynamic = 'force-static';

export default function OpenGraphImage() {
  const { paper, ink } = siteConfig.colors;

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '72px 88px',
        background: paper,
        color: ink,
        borderBottom: `24px solid ${ink}`,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', width: 640 }}>
        <div
          style={{
            display: 'flex',
            fontSize: 24,
            letterSpacing: 6,
            fontWeight: 700,
            color: '#a64c2d',
          }}
        >
          GRAND HAVEN, MICHIGAN
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 96,
            fontWeight: 700,
            letterSpacing: -1,
            marginTop: 20,
          }}
        >
          Ottawa Oasis
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 40,
            lineHeight: 1.3,
            marginTop: 24,
            color: '#5d6c60',
          }}
        >
          {siteConfig.tagline}
        </div>
        <div style={{ display: 'flex', fontSize: 26, marginTop: 40 }}>
          A pond of the Ancient and Honorable Order of Turtles
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 380,
          height: 380,
          borderRadius: 190,
          background: '#e6ebdd',
          border: `6px solid ${ink}`,
        }}
      >
        <svg width="300" height="203" viewBox="0 0 80 54" fill="none">
          <path d="M10 35C10 2 54 2 59 35H10Z" fill="#779661" />
          <g
            stroke={ink}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M10 35C10 2 54 2 59 35H10Z" />
            <path d="m25 16 17-2 9 13-8 9-18-1-7-11 7-8Zm0 0-4-6m21 4 3-6m6 19 6-3m-32 11-4 5" />
            <path
              d="M9 35q25 10 51 0v7q-27 9-51-1v-6Zm50-4 5-12q5-8 12-1 6 9-4 13l-12 7M18 45l-3 6h10l4-6m18 0 4 6h10l-3-8M9 35l-6 5h6"
              fill="#a4b980"
            />
          </g>
          <circle cx="72" cy="23" r="1.5" fill={ink} />
        </svg>
      </div>
    </div>,
    size
  );
}
