import { ImageResponse } from 'next/og';
import { siteConfig } from '@/lib/site';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export const dynamic = 'force-static';

export default function AppleIcon() {
  const { paper, ink } = siteConfig.colors;

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: ink,
      }}
    >
      <svg width="132" height="90" viewBox="0 0 80 54" fill="none">
        <g
          stroke={paper}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M10 35C10 2 54 2 59 35H10Z" fill="#93ad75" />
          <path d="m25 16 17-2 9 13-8 9-18-1-7-11 7-8Z" />
          <path
            d="M9 35q25 10 51 0v7q-27 9-51-1v-6Zm50-4 5-12q5-8 12-1 6 9-4 13l-12 7M18 45l-3 6h10l4-6m18 0 4 6h10l-3-8"
            fill="#93ad75"
          />
        </g>
        <circle cx="72" cy="23" r="1.5" fill={ink} />
      </svg>
    </div>,
    size
  );
}
