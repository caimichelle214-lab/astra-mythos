import { useMemo } from 'react';
import type { ConstellationProfile } from '../types/data';

interface MiniConstellationProps {
  profile: ConstellationProfile;
  className?: string;
}

interface Point {
  x: number;
  y: number;
}

interface Geometry {
  path: string;
  points: Array<Point & { hip: number; magnitude: number }>;
}

function buildGeometry(profile: ConstellationProfile): Geometry | null {
  const stars = profile.astronomy.stars;
  if (stars.length === 0) {
    return null;
  }

  const centerRaDegrees = profile.astronomy.map.centerRaHours * 15;
  const centerDec = profile.astronomy.map.centerDecDeg;
  const cosCenterDec = Math.cos((centerDec * Math.PI) / 180);

  const projected = new Map<number, Point>();
  for (const star of stars) {
    const raDegrees = star.raHours * 15;
    const deltaRa = ((raDegrees - centerRaDegrees + 540) % 360) - 180;
    projected.set(star.hip, {
      x: deltaRa * cosCenterDec,
      y: -(star.decDeg - centerDec),
    });
  }

  const allPoints = [...projected.values()];
  const minX = Math.min(...allPoints.map((point) => point.x));
  const maxX = Math.max(...allPoints.map((point) => point.x));
  const minY = Math.min(...allPoints.map((point) => point.y));
  const maxY = Math.max(...allPoints.map((point) => point.y));
  const span = Math.max(maxX - minX, maxY - minY, 0.001);
  const padding = 12;
  const scale = (100 - padding * 2) / span;
  const offsetX = 50 - ((minX + maxX) / 2) * scale;
  const offsetY = 50 - ((minY + maxY) / 2) * scale;

  const toSvg = (point: Point): Point => ({
    x: point.x * scale + offsetX,
    y: point.y * scale + offsetY,
  });

  const pathParts: string[] = [];
  for (const line of profile.astronomy.stickFigure.lines) {
    const linePoints = line
      .map((hip) => projected.get(hip))
      .filter((point): point is Point => Boolean(point))
      .map(toSvg);
    if (linePoints.length > 1) {
      pathParts.push(
        linePoints
          .map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x.toFixed(2)} ${point.y.toFixed(2)}`)
          .join(' '),
      );
    }
  }

  const points = stars.map((star) => {
    const point = projected.get(star.hip);
    return {
      ...(point ? toSvg(point) : { x: 50, y: 50 }),
      hip: star.hip,
      magnitude: star.magnitude,
    };
  });

  return { path: pathParts.join(' '), points };
}

/**
 * A small, data-driven rendering of the actual stick-figure geometry. It is
 * decorative: the card text carries the accessible name and link purpose.
 */
export function MiniConstellation({ profile, className = '' }: MiniConstellationProps) {
  const geometry = useMemo(() => buildGeometry(profile), [profile]);

  if (!geometry) {
    return null;
  }

  return (
    <svg
      className={`mini-constellation ${className}`.trim()}
      viewBox="0 0 100 100"
      role="presentation"
      aria-hidden="true"
      focusable="false"
    >
      <circle className="mini-constellation__ring" cx="50" cy="50" r="45" />
      <path className="mini-constellation__path" d={geometry.path} />
      {geometry.points.map((point, index) => {
        const radius = Math.max(0.55, Math.min(1.9, 2.25 - (point.magnitude - 1) * 0.18));
        return (
          <circle
            key={`${point.hip}-${index}`}
            className="mini-constellation__star"
            cx={point.x}
            cy={point.y}
            r={radius}
            style={{ animationDelay: `${(index % 7) * -0.42}s` }}
          />
        );
      })}
    </svg>
  );
}
