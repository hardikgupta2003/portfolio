interface AndroidMascotProps {
  size?: number;
  className?: string;
}

// Minimal Android "bugdroid" mascot, drawn as flat geometric shapes.
export function AndroidMascot({ size = 24, className }: AndroidMascotProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* antennae */}
      <path
        d="M7.2 5.2 5.6 3.3M16.8 5.2l1.6-1.9"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      {/* head/body dome */}
      <path
        d="M5 10.2C5 6.9 8.13 4.3 12 4.3s7 2.6 7 5.9v7.1a1.7 1.7 0 0 1-1.7 1.7H6.7A1.7 1.7 0 0 1 5 17.3v-7.1Z"
        fill="currentColor"
      />
      {/* eyes */}
      <circle cx="9.3" cy="10.1" r="1" fill="var(--md-surface, #0d120f)" />
      <circle cx="14.7" cy="10.1" r="1" fill="var(--md-surface, #0d120f)" />
      {/* arms */}
      <rect x="1.8" y="9.6" width="2.4" height="6.4" rx="1.2" fill="currentColor" />
      <rect x="19.8" y="9.6" width="2.4" height="6.4" rx="1.2" fill="currentColor" />
      {/* legs */}
      <rect x="8" y="20" width="2.3" height="3" rx="1.1" fill="currentColor" />
      <rect x="13.7" y="20" width="2.3" height="3" rx="1.1" fill="currentColor" />
    </svg>
  );
}
