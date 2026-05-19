interface ClawLogoProps {
  className?: string;
  color?: string;
  strokeWidth?: number;
}

/**
 * Three vertical claw scratches — the M of Monster, abstracted.
 * Pure SVG so it scales cleanly and can be colour-driven from data.
 */
export function ClawLogo({
  className = '',
  color = '#3afc6a',
  strokeWidth = 22,
}: ClawLogoProps) {
  return (
    <svg
      viewBox="0 0 240 280"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M50 24 C42 96 56 168 70 252"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M120 14 C112 96 128 176 122 262"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M190 24 C198 96 184 168 170 252"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}
