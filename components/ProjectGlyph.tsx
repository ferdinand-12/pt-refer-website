const patterns: Record<number, (id: string) => React.ReactNode> = {
  1: (id) => (
    <>
      <rect x="0" y="0" width="100" height="100" fill={`url(#${id})`} />
      {[...Array(6)].map((_, i) => (
        <rect
          key={i}
          x={10 + i * 14}
          y={20 + ((i * 13) % 50)}
          width="8"
          height="8"
          rx="2"
          fill="rgba(245,197,66,0.5)"
        />
      ))}
      <circle cx="70" cy="30" r="18" fill="none" stroke="rgba(245,197,66,0.35)" />
    </>
  ),
  2: (id) => (
    <>
      <rect x="0" y="0" width="100" height="100" fill={`url(#${id})`} />
      {[...Array(4)].map((_, i) => (
        <line
          key={i}
          x1="0"
          y1={20 + i * 20}
          x2="100"
          y2={20 + i * 20}
          stroke="rgba(245,243,238,0.15)"
        />
      ))}
      <rect x="20" y="35" width="60" height="30" rx="4" fill="rgba(245,197,66,0.18)" stroke="rgba(245,197,66,0.4)" />
    </>
  ),
  3: (id) => (
    <>
      <rect x="0" y="0" width="100" height="100" fill={`url(#${id})`} />
      {[...Array(5)].map((_, i) => (
        <circle
          key={i}
          cx={15 + i * 18}
          cy={50 + Math.sin(i) * 20}
          r="3"
          fill="rgba(245,197,66,0.6)"
        />
      ))}
      <path
        d="M15 50 L33 60 L51 40 L69 55 L87 35"
        fill="none"
        stroke="rgba(245,243,238,0.3)"
      />
    </>
  ),
  4: (id) => (
    <>
      <rect x="0" y="0" width="100" height="100" fill={`url(#${id})`} />
      <rect x="25" y="15" width="50" height="70" rx="8" fill="none" stroke="rgba(245,197,66,0.4)" />
      <rect x="33" y="26" width="34" height="48" rx="2" fill="rgba(245,197,66,0.12)" />
    </>
  ),
  5: (id) => (
    <>
      <rect x="0" y="0" width="100" height="100" fill={`url(#${id})`} />
      <rect x="15" y="20" width="30" height="20" rx="3" fill="rgba(245,197,66,0.3)" />
      <rect x="55" y="20" width="30" height="45" rx="3" fill="rgba(245,243,238,0.1)" />
      <rect x="15" y="50" width="30" height="30" rx="3" fill="rgba(245,243,238,0.1)" />
    </>
  ),
};

export default function ProjectGlyph({
  seed,
  className,
}: {
  seed: number;
  className?: string;
}) {
  const id = `glyph-grad-${seed}`;
  const pattern = patterns[((seed - 1) % 5) + 1];

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#141414" />
          <stop offset="100%" stopColor="#0a0a0a" />
        </linearGradient>
      </defs>
      {pattern(id)}
    </svg>
  );
}
