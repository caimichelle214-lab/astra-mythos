import { forwardRef, useId, useMemo } from 'react';
import type { ConstellationProfile } from '../../types/data';
import {
  ZODIAC_CARD_FRAME_PATH,
  ZODIAC_CARD_ILLUSTRATIONS,
  type ZodiacCardIllustration,
} from '../../data/zodiacCardIllustrations';
import { ZODIAC_GLYPHS } from '../../data/zodiacGlyphs';
import { getCardFaceContent } from '../../lib/cardContent';
import {
  CARD_CHINESE_FONT,
  CARD_DISPLAY_FONT,
  CARD_SANS_FONT,
  CARD_SYMBOL_FONT,
} from '../../lib/cardTextLayout';

interface Star {
  x: number;
  y: number;
  r: number;
  opacity: number;
  tone: 'warm' | 'cool' | 'white';
}

function seededRandom(seed: number): () => number {
  let value = seed >>> 0;
  return () => {
    value = (value + 0x6d2b79f5) >>> 0;
    let t = value;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeStars(seed: number, count: number): Star[] {
  const random = seededRandom(seed);
  return Array.from({ length: count }, () => {
    const pick = random();
    return {
      x: 34 + random() * 956,
      y: 28 + random() * 1474,
      r: 0.6 + random() * 1.55,
      opacity: 0.18 + random() * 0.68,
      tone: pick > 0.82 ? 'cool' : pick > 0.54 ? 'white' : 'warm',
    };
  });
}

function starColor(tone: Star['tone']): string {
  if (tone === 'cool') return '#c6d8ff';
  if (tone === 'white') return '#fff8e8';
  return '#efd7a5';
}

function starPath(cx: number, cy: number, outer: number, inner: number, points = 8): string {
  const vertices: string[] = [];
  for (let index = 0; index < points * 2; index += 1) {
    const radius = index % 2 === 0 ? outer : inner;
    const angle = (-Math.PI / 2) + (index * Math.PI) / points;
    vertices.push(`${(cx + Math.cos(angle) * radius).toFixed(2)} ${(cy + Math.sin(angle) * radius).toFixed(2)}`);
  }
  return `M ${vertices.join(' L ')} Z`;
}

function Sparkle({ x, y, size, opacity = 1 }: { x: number; y: number; size: number; opacity?: number }) {
  return (
    <path
      d={`M ${x} ${y - size} L ${x + size * 0.18} ${y - size * 0.18} L ${x + size} ${y} L ${x + size * 0.18} ${y + size * 0.18} L ${x} ${y + size} L ${x - size * 0.18} ${y + size * 0.18} L ${x - size} ${y} L ${x - size * 0.18} ${y - size * 0.18} Z`}
      fill="#f6dea6"
      opacity={opacity}
    />
  );
}

function CardBackground({
  uid,
  stars,
}: {
  uid: string;
  stars: Star[];
}) {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-bg`} cx="50%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#11243e" />
          <stop offset="44%" stopColor="#09182b" />
          <stop offset="100%" stopColor="#040a13" />
        </radialGradient>
        <radialGradient id={`${uid}-vignette`} cx="50%" cy="48%" r="68%">
          <stop offset="52%" stopColor="#02050a" stopOpacity="0" />
          <stop offset="100%" stopColor="#02050a" stopOpacity="0.72" />
        </radialGradient>
        <radialGradient id={`${uid}-warmth`} cx="17%" cy="72%" r="64%">
          <stop offset="0%" stopColor="#6f2426" stopOpacity="0.22" />
          <stop offset="52%" stopColor="#471a20" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#07111b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f9e6b7" />
          <stop offset="28%" stopColor="#e2bd7d" />
          <stop offset="58%" stopColor="#b88a48" />
          <stop offset="78%" stopColor="#d7ae68" />
          <stop offset="100%" stopColor="#f0d196" />
        </linearGradient>
        <linearGradient id={`${uid}-frame-edge`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f6dca5" />
          <stop offset="32%" stopColor="#b78948" />
          <stop offset="67%" stopColor="#e5c58b" />
          <stop offset="100%" stopColor="#8f6631" />
        </linearGradient>
        <pattern id={`${uid}-paper`} width="58" height="58" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="13" r="0.7" fill="#f8ecd3" opacity="0.04" />
          <circle cx="33" cy="7" r="0.45" fill="#02040a" opacity="0.22" />
          <circle cx="46" cy="38" r="0.75" fill="#f8ecd3" opacity="0.035" />
          <circle cx="21" cy="49" r="0.5" fill="#02040a" opacity="0.18" />
          <path d="M 2 29 L 14 27 L 11 41 Z" fill="none" stroke="#e4c88d" strokeWidth="0.28" strokeOpacity="0.05" />
        </pattern>
      </defs>

      <rect x="0" y="0" width="1024" height="1536" rx="40" fill={`url(#${uid}-bg)`} />
      <rect x="0" y="0" width="1024" height="1536" rx="40" fill={`url(#${uid}-warmth)`} />

      <g opacity="0.52" aria-hidden="true">
        {stars.map((star, index) => (
          <circle
            key={index}
            cx={star.x}
            cy={star.y}
            r={star.r}
            fill={starColor(star.tone)}
            opacity={star.opacity}
          />
        ))}
      </g>
      <g aria-hidden="true">
        <Sparkle x={180} y={142} size={8} opacity={0.42} />
        <Sparkle x={824} y={112} size={6} opacity={0.38} />
        <Sparkle x={146} y={688} size={5} opacity={0.34} />
        <Sparkle x={882} y={710} size={7} opacity={0.34} />
        <Sparkle x={292} y={330} size={5} opacity={0.3} />
        <Sparkle x={746} y={444} size={6} opacity={0.32} />
      </g>

      <g fill="none" stroke="#d9b274" strokeWidth="0.7" opacity="0.12" aria-hidden="true">
        <circle cx="512" cy="790" r="445" />
        <circle cx="512" cy="790" r="420" strokeDasharray="2 8" />
        <circle cx="512" cy="790" r="398" />
        <path d="M 512 342 L 512 1238" strokeDasharray="1 10" />
        <path d="M 116 790 L 908 790" strokeDasharray="1 10" />
      </g>

      <rect x="0" y="0" width="1024" height="1536" rx="40" fill={`url(#${uid}-paper)`} opacity="0.55" />
      <rect x="0" y="0" width="1024" height="1536" rx="40" fill={`url(#${uid}-vignette)`} />

      <rect x="14" y="14" width="996" height="1508" rx="32" fill="none" stroke={`url(#${uid}-frame-edge)`} strokeWidth="2.2" />
      <rect x="23" y="23" width="978" height="1490" rx="28" fill="none" stroke={`url(#${uid}-gold)`} strokeWidth="1" />
      <rect x="31" y="31" width="962" height="1474" rx="24" fill="none" stroke="#caa363" strokeWidth="0.65" opacity="0.8" />

      <path
        d="M 148 69 C 205 28 246 27 292 56 M 876 69 C 819 28 778 27 732 56"
        fill="none"
        stroke={`url(#${uid}-gold)`}
        strokeWidth="1.3"
        opacity="0.8"
      />
    </>
  );
}

const FRAME_CORNER = 280;
const FRAME_SOURCE_SIZE = 890;

function FrameCorner({
  x,
  y,
  viewBoxX,
  viewBoxY,
  maskId,
}: {
  x: number;
  y: number;
  viewBoxX: number;
  viewBoxY: number;
  maskId: string;
}) {
  return (
    <svg
      x={x}
      y={y}
      width={FRAME_CORNER}
      height={FRAME_CORNER}
      viewBox={`${viewBoxX} ${viewBoxY} ${FRAME_CORNER} ${FRAME_CORNER}`}
      overflow="hidden"
      mask={maskId}
      aria-hidden="true"
    >
      <image
        href={ZODIAC_CARD_FRAME_PATH}
        x="0"
        y="0"
        width={FRAME_SOURCE_SIZE}
        height={FRAME_SOURCE_SIZE}
        opacity="0.9"
      />
    </svg>
  );
}

function CardFrameOverlay({ uid }: { uid: string }) {
  const corners = [
    { key: 'tl', x: 0, y: 0, cx: 0, cy: 0 },
    { key: 'tr', x: 1024 - FRAME_CORNER, y: 0, cx: 1024, cy: 0 },
    { key: 'bl', x: 0, y: 1536 - FRAME_CORNER, cx: 0, cy: 1536 },
    { key: 'br', x: 1024 - FRAME_CORNER, y: 1536 - FRAME_CORNER, cx: 1024, cy: 1536 },
  ] as const;
  return (
    <g aria-hidden="true">
      <defs>
        {corners.map((corner) => (
          <radialGradient
            key={`gradient-${corner.key}`}
            id={`${uid}-corner-fade-${corner.key}`}
            gradientUnits="userSpaceOnUse"
            cx={corner.cx}
            cy={corner.cy}
            r="370"
          >
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.46" stopColor="#ffffff" />
            <stop offset="0.88" stopColor="#000000" />
            <stop offset="1" stopColor="#000000" />
          </radialGradient>
        ))}
        {corners.map((corner) => (
          <mask
            key={`mask-${corner.key}`}
            id={`${uid}-corner-mask-${corner.key}`}
            maskUnits="userSpaceOnUse"
            x={corner.x}
            y={corner.y}
            width={FRAME_CORNER}
            height={FRAME_CORNER}
          >
            <rect
              x={corner.x}
              y={corner.y}
              width={FRAME_CORNER}
              height={FRAME_CORNER}
              fill={`url(#${uid}-corner-fade-${corner.key})`}
            />
          </mask>
        ))}
      </defs>
      <FrameCorner x={corners[0].x} y={corners[0].y} viewBoxX={0} viewBoxY={0} maskId={`${uid}-corner-mask-tl`} />
      <FrameCorner
        x={corners[1].x}
        y={corners[1].y}
        viewBoxX={FRAME_SOURCE_SIZE - FRAME_CORNER}
        viewBoxY={0}
        maskId={`${uid}-corner-mask-tr`}
      />
      <FrameCorner
        x={corners[2].x}
        y={corners[2].y}
        viewBoxX={0}
        viewBoxY={FRAME_SOURCE_SIZE - FRAME_CORNER}
        maskId={`${uid}-corner-mask-bl`}
      />
      <FrameCorner
        x={corners[3].x}
        y={corners[3].y}
        viewBoxX={FRAME_SOURCE_SIZE - FRAME_CORNER}
        viewBoxY={FRAME_SOURCE_SIZE - FRAME_CORNER}
        maskId={`${uid}-corner-mask-br`}
      />
    </g>
  );
}

function BottomCompass({ uid }: { uid: string }) {
  return (
    <g transform="translate(512 1478)" aria-hidden="true">
      <circle r="38" fill="#07101b" stroke={`url(#${uid}-gold)`} strokeWidth="1.6" />
      <circle r="29" fill="none" stroke="#c79b58" strokeWidth="0.7" opacity="0.68" />
      <path d={starPath(0, 0, 29, 8, 8)} fill={`url(#${uid}-gold)`} opacity="0.9" />
      <circle r="4.2" fill="#f8e4b2" />
      {Array.from({ length: 12 }, (_, index) => {
        const angle = (index * Math.PI) / 6;
        return (
          <circle
            key={index}
            cx={Math.cos(angle) * 43}
            cy={Math.sin(angle) * 43}
            r="1.2"
            fill="#d2aa68"
            opacity="0.72"
          />
        );
      })}
    </g>
  );
}

export interface ZodiacCardFaceProps {
  profile: ConstellationProfile;
  className?: string;
}

/**
 * The collectible front. The final approved artwork is a complete 2:3 card
 * illustration with its own typography, ornament and physical border. It is
 * wrapped in a live SVG so the viewer, deck and high-resolution export can use
 * the same asset without rebuilding or altering the approved design.
 */
export const ZodiacCardFace = forwardRef<SVGSVGElement, ZodiacCardFaceProps>(
  function ZodiacCardFace({ profile, className }, ref) {
    const content = getCardFaceContent(profile);
    const art: ZodiacCardIllustration =
      ZODIAC_CARD_ILLUSTRATIONS[profile.id] ?? ZODIAC_CARD_ILLUSTRATIONS.aries;
    if (!ZODIAC_CARD_ILLUSTRATIONS[profile.id]) {
      console.error(`Missing card artwork for "${profile.id}"`);
    }

    return (
      <svg
        ref={ref}
        className={className}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1024 1536"
        role="img"
        aria-label={`${content.nameEn} zodiac card. ${art.alt}`}
        data-zodiac-card={profile.id}
        data-card-face="front"
      >
        <image
          href={art.path}
          x="0"
          y="0"
          width="1024"
          height="1536"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        />
      </svg>
    );
  },
);

export const ZodiacCardBack = forwardRef<
  SVGSVGElement,
  { profile: ConstellationProfile; placeholder?: boolean; className?: string }
>(function ZodiacCardBack({ profile, placeholder = false, className }, ref) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const content = getCardFaceContent(profile);
  const stars = useMemo(() => makeStars(profile.traditionalZodiacOrder * 313 + 91, 94), [profile.traditionalZodiacOrder]);
  const glyph = placeholder ? '✦' : ZODIAC_GLYPHS[profile.id] ?? '✦';
  const orderText = placeholder ? 'XII' : content.orderLabel;

  return (
    <svg
      ref={ref}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1024 1536"
      role="img"
      aria-label={placeholder ? 'Back of a blank ASTRA MYTHOS zodiac card.' : `Back of the ${content.nameEn} card: ASTRA MYTHOS.`}
      data-zodiac-card={profile.id}
      data-card-face="back"
    >
      <CardBackground uid={uid} stars={stars} />
      <defs>
        <radialGradient id={`${uid}-back-halo`} cx="50%" cy="46%" r="42%">
          <stop offset="0%" stopColor="#273e5b" stopOpacity="0.5" />
          <stop offset="65%" stopColor="#0b1a2d" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#06101c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="1024" height="1536" rx="40" fill={`url(#${uid}-back-halo)`} />
      <CardFrameOverlay uid={uid} />

      <g opacity="0.8" aria-hidden="true">
        <circle cx="512" cy="690" r="236" fill="none" stroke="#d5ad6b" strokeWidth="1.3" />
        <circle cx="512" cy="690" r="220" fill="none" stroke="#d5ad6b" strokeWidth="0.7" opacity="0.7" />
        <circle cx="512" cy="690" r="152" fill="none" stroke="#d5ad6b" strokeWidth="0.8" opacity="0.56" strokeDasharray="2 7" />
        {Array.from({ length: 24 }, (_, index) => {
          const angle = (index * Math.PI) / 12;
          return (
            <line
              key={index}
              x1={512 + Math.cos(angle) * 220}
              y1={690 + Math.sin(angle) * 220}
              x2={512 + Math.cos(angle) * (index % 2 === 0 ? 246 : 236)}
              y2={690 + Math.sin(angle) * (index % 2 === 0 ? 246 : 236)}
              stroke="#d9b476"
              strokeWidth="0.8"
              opacity="0.66"
            />
          );
        })}
        <path d={starPath(512, 690, 132, 38, 8)} fill="#b98c4d" opacity="0.3" />
        <path d={starPath(512, 690, 96, 24, 8)} fill={`url(#${uid}-gold)`} opacity="0.92" />
        <circle cx="512" cy="690" r="15" fill="#07111b" stroke="#f0d497" strokeWidth="1.3" />
        <circle cx="512" cy="690" r="5" fill="#f6dea6" />
        <text
          x="512"
          y="586"
          textAnchor="middle"
          fontFamily={CARD_SYMBOL_FONT}
          fontSize="58"
          fill="#f0d395"
        >
          {glyph}
        </text>
        <text
          x="512"
          y="916"
          textAnchor="middle"
          fontFamily={CARD_SANS_FONT}
          fontSize="14"
          fontWeight="700"
          letterSpacing="4"
          fill="#d6b174"
        >
          {orderText} / XII
        </text>
      </g>

      <text
        x="512"
        y="1134"
        textAnchor="middle"
        fontFamily={CARD_DISPLAY_FONT}
        fontSize="48"
        letterSpacing="10"
        fill={`url(#${uid}-gold)`}
      >
        ASTRA MYTHOS
      </text>
      <line x1="276" y1="1162" x2="748" y2="1162" stroke="#d5ac6a" strokeWidth="0.9" opacity="0.7" />
      <Sparkle x={512} y={1162} size={5} opacity={0.85} />
      <text
        x="512"
        y="1210"
        textAnchor="middle"
        fontFamily={CARD_DISPLAY_FONT}
        fontSize="27"
        fontStyle="italic"
        fill="#e5c78f"
      >
        Zodiac Card Collection
      </text>
      <text
        x="512"
        y="1252"
        textAnchor="middle"
        fontFamily={CARD_CHINESE_FONT}
        fontSize="26"
        fill="#d3b47d"
      >
        十二星座典藏卡
      </text>
      <text
        x="512"
        y="1338"
        textAnchor="middle"
        fontFamily={CARD_DISPLAY_FONT}
        fontSize="18"
        fontStyle="italic"
        fill="#c7a46c"
      >
        — Stars · Myths · Memory —
      </text>
      <text
        x="512"
        y="1364"
        textAnchor="middle"
        fontFamily={CARD_CHINESE_FONT}
        fontSize="18"
        fill="#a98a5c"
      >
        星辰 · 神话 · 记忆
      </text>

      <BottomCompass uid={uid} />
    </svg>
  );
});
