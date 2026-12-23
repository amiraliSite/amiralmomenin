type IconProps = { size?: number; color?: string };

export function Khatam({ size = 24, color = '#e3c47f' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="5.5" y="5.5" width="13" height="13" stroke={color} strokeWidth="1.3" />
      <rect x="5.5" y="5.5" width="13" height="13" stroke={color} strokeWidth="1.3" transform="rotate(45 12 12)" />
      <circle cx="12" cy="12" r="2" fill={color} />
    </svg>
  );
}

export function Icon({ name, size = 22, color = 'currentColor' }: { name: string; size?: number; color?: string }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: color, strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };
  switch (name) {
    case 'book':
      return (
        <svg {...common}>
          <path d="M4 19.5V5a2 2 0 0 1 2-2h13.5v16.5H6a2 2 0 0 0-2 2Z" />
          <path d="M19.5 19.5H6a2 2 0 0 0-2 2" />
          <path d="M8.5 7.5h7M8.5 11h5" />
        </svg>
      );
    case 'sword':
      return (
        <svg {...common}>
          <path d="M14.5 17.5 4 7V4h3l10.5 10.5" />
          <path d="m13 19 6-6M16 21l5-5M4 7l3 3" />
        </svg>
      );
    case 'scales':
      return (
        <svg {...common}>
          <path d="M12 3v18M7 21h10M12 6h7l-2.2 5.6a3.4 3.4 0 0 0 4.4 0L19 6M12 6H5l2.2 5.6a3.4 3.4 0 0 1-4.4 0L5 6" />
        </svg>
      );
    case 'heart':
      return (
        <svg {...common}>
          <path d="M12 20.5C6 16 3 12.5 3 8.8 3 6 5.2 4 7.6 4c1.8 0 3.4 1 4.4 2.6C13 5 14.6 4 16.4 4 18.8 4 21 6 21 8.8c0 3.7-3 7.2-9 11.7Z" />
        </svg>
      );
    case 'pen':
      return (
        <svg {...common}>
          <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
      );
    case 'moon':
      return (
        <svg {...common}>
          <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.6 6.6 0 0 0 9.8 9.8Z" />
        </svg>
      );
    case 'star':
      return (
        <svg {...common}>
          <path d="M12 3l2.6 5.4 6 .9-4.3 4.2 1 5.9L12 16.6l-5.3 2.8 1-5.9L3.4 9.3l6-.9L12 3Z" />
        </svg>
      );
    case 'arrow':
      return (
        <svg {...common}>
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
      );
    case 'chevronDown':
      return (
        <svg {...common}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      );
    case 'close':
      return (
        <svg {...common}>
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      );
    case 'menu':
      return (
        <svg {...common}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      );
    default:
      return null;
  }
}
