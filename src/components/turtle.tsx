import { useId } from 'react';

export function Turtle({ className }: { className?: string }) {
  const shellClip = useId();
  return (
    <svg
      className={className}
      viewBox="0 0 80 54"
      fill="none"
      aria-hidden="true"
    >
      <g
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <clipPath id={shellClip}>
          <path d="M10 35C10 2 54 2 59 35H10Z" />
        </clipPath>
        <path
          clipPath={`url(#${shellClip})`}
          d="m25 16 17-2 9 13-8 9-18-1-7-11 7-8Zm0 0-4-6m21 4 3-6m6 19 6-3m-32 11-4 5"
        />
        <path d="M10 35C10 2 54 2 59 35H10Z" />
        <path d="M9 35q25 10 51 0v7q-27 9-51-1v-6Zm50-4 5-12q5-8 12-1 6 9-4 13l-12 7M18 45l-3 6h10l4-6m18 0 4 6h10l-3-8M9 35l-6 5h6" />
      </g>
      <circle cx="72" cy="23" r="1.5" fill="currentColor" />
    </svg>
  );
}
