import type { Monster } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface MonsterCanProps {
  monster: Monster;
  className?: string;
}

/**
 * Pure-SVG illustration of a Monster Energy 16 oz can.
 *
 * Design notes:
 * - viewBox is 180×420 (≈ 0.43 aspect ratio) so the can reads wide and
 *   substantial, close to a real 473 ml slim can.
 * - All printed content (claw, wordmark, flavour, barcode) lives inside a
 *   <clipPath> that follows the body silhouette, so nothing can ever spill
 *   outside the can — even on long flavour names like "MARACUJÁ TROPICAL".
 * - The claw is the dominant element, scaled to fill ~85% of body width.
 */
export function MonsterCan({ monster, className = '' }: MonsterCanProps) {
  const { tl } = useLanguage();
  const id = monster.id;
  const flavorLabel = tl(monster.flavor).toUpperCase();

  // Single body silhouette path — referenced by both the fill and the clipPath
  // so they stay in lockstep.
  const bodyPath =
    'M 12,30 Q 12,14 28,14 L 152,14 Q 168,14 168,30 L 168,390 Q 168,406 152,406 L 28,406 Q 12,406 12,390 Z';

  return (
    <svg
      viewBox="0 0 180 420"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-label={`${monster.name} can`}
    >
      <defs>
        {/* Body cylinder lighting — soft dark edges so it works on light AND dark cans */}
        <linearGradient id={`body-${id}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#000" stopOpacity="0.42" />
          <stop offset="8%" stopColor={monster.primaryColor} />
          <stop offset="50%" stopColor={monster.secondaryColor} />
          <stop offset="92%" stopColor={monster.primaryColor} />
          <stop offset="100%" stopColor="#000" stopOpacity="0.42" />
        </linearGradient>

        {/* Top metal cap */}
        <linearGradient id={`top-${id}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#1f1f1f" />
          <stop offset="30%" stopColor="#9b9b9b" />
          <stop offset="55%" stopColor="#e9e9e9" />
          <stop offset="100%" stopColor="#262626" />
        </linearGradient>

        {/* Bottom rim */}
        <linearGradient id={`bot-${id}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#121212" />
          <stop offset="50%" stopColor="#5b5b5b" />
          <stop offset="100%" stopColor="#121212" />
        </linearGradient>

        {/* Vertical reflection highlight */}
        <linearGradient id={`hi-${id}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0" />
          <stop offset="50%" stopColor="#fff" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>

        {/* Anything inside this clip is locked to the body silhouette */}
        <clipPath id={`clip-${id}`}>
          <path d={bodyPath} />
        </clipPath>
      </defs>

      {/* Body fill */}
      <path d={bodyPath} fill={`url(#body-${id})`} />

      {/* All printed content lives here — nothing can leak past the body edge */}
      <g clipPath={`url(#clip-${id})`}>
        {/* Left gloss + right side shadow give the cylinder its volume */}
        <rect x="22" y="14" width="5" height="392" fill={`url(#hi-${id})`} />
        <rect x="153" y="14" width="5" height="392" fill="#000" opacity="0.25" />

        {/* Massive claw — the brand signature, fills the upper half of the can */}
        <g transform="translate(24 48) scale(0.55)" opacity="0.96">
          <path
            d="M50 24 C42 96 56 168 70 252"
            stroke={monster.accentColor}
            strokeWidth="28"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M120 14 C112 96 128 176 122 262"
            stroke={monster.accentColor}
            strokeWidth="28"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M190 24 C198 96 184 168 170 252"
            stroke={monster.accentColor}
            strokeWidth="28"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* Wordmark stack */}
        <text
          x="90"
          y="236"
          textAnchor="middle"
          fontFamily="Anton, Impact, sans-serif"
          fontSize="32"
          letterSpacing="2"
          fill={monster.textColor}
        >
          MONSTER
        </text>
        <text
          x="90"
          y="258"
          textAnchor="middle"
          fontFamily="Anton, Impact, sans-serif"
          fontSize="13"
          letterSpacing="5"
          fill={monster.accentColor}
        >
          ENERGY
        </text>

        {/* Divider hairline */}
        <line
          x1="42"
          y1="280"
          x2="138"
          y2="280"
          stroke={monster.textColor}
          strokeOpacity="0.32"
          strokeWidth="0.6"
        />

        {/* Flavour name */}
        <text
          x="90"
          y="300"
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9"
          letterSpacing="1"
          fill={monster.textColor}
          opacity="0.94"
        >
          {flavorLabel}
        </text>

        {/* Volume + edition */}
        <text
          x="90"
          y="318"
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontSize="6"
          letterSpacing="1.5"
          fill={monster.textColor}
          opacity="0.55"
        >
          473 ML · 16 FL OZ
        </text>

        {/* Barcode strip near the bottom — purely decorative */}
        <g transform="translate(60 358)">
          {Array.from({ length: 22 }).map((_, i) => (
            <rect
              key={i}
              x={i * 2.6}
              y={0}
              width={i % 3 === 0 ? 1.6 : 0.8}
              height={14}
              fill={monster.textColor}
              opacity="0.7"
            />
          ))}
        </g>

        {/* Tiny SKU stamp */}
        <text
          x="90"
          y="386"
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontSize="5"
          letterSpacing="1.5"
          fill={monster.textColor}
          opacity="0.4"
        >
          MNSTR · {monster.year}
        </text>
      </g>

      {/* Top metal cap drawn on top of the body */}
      <ellipse cx="90" cy="14" rx="78" ry="8" fill={`url(#top-${id})`} />
      <ellipse cx="90" cy="16" rx="72" ry="3" fill="#0a0a0a" />
      {/* Pull tab */}
      <rect x="68" y="9" width="44" height="7" rx="2" fill="#3d3d3d" />
      <circle cx="76" cy="12.5" r="1.8" fill="#0a0a0a" />

      {/* Bottom rim */}
      <ellipse cx="90" cy="406" rx="76" ry="7" fill={`url(#bot-${id})`} />
      <ellipse cx="90" cy="408" rx="70" ry="3" fill="#0a0a0a" opacity="0.5" />
    </svg>
  );
}
