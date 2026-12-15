/**
 * Projection for the zodiac map.
 *
 * Equatorial J2000 positions are first converted to ecliptic longitude (λ) and
 * latitude (β) using the J2000 obliquity. The annular map then wraps λ around
 * the north ecliptic pole and maps β to a radial offset from a mean zodiac
 * ring. The radial scale is chosen so that, at the ring, one degree of latitude
 * has the same on-map length as one degree of longitude.
 *
 * This is not an official constellation-boundary projection and does not use
 * invented positions. It is a visual atlas convention chosen to keep all twelve
 * zodiac figures in one circular composition.
 */

export const VIEWBOX_MIN = -500;
export const VIEWBOX_SIZE = 1000;
export const ECLIPTIC_RING_RADIUS = 300;
export const RADIAL_SCALE = (ECLIPTIC_RING_RADIUS * Math.PI) / 180;

const DEG_TO_RAD = Math.PI / 180;
const OBLIQUITY_DEG = 23.4392911;
const OBLIQUITY = OBLIQUITY_DEG * DEG_TO_RAD;

export interface EclipticPoint {
  lambdaDeg: number;
  betaDeg: number;
}

export interface ProjectedPoint {
  x: number;
  y: number;
  radius: number;
  angleRad: number;
  lambdaDeg: number;
  betaDeg: number;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function equatorialToEcliptic(
  raHours: number,
  decDeg: number,
): EclipticPoint {
  const ra = raHours * 15 * DEG_TO_RAD;
  const dec = decDeg * DEG_TO_RAD;

  const x = Math.cos(dec) * Math.cos(ra);
  const y = Math.cos(dec) * Math.sin(ra);
  const z = Math.sin(dec);

  const yEcliptic = y * Math.cos(OBLIQUITY) + z * Math.sin(OBLIQUITY);
  const zEcliptic = -y * Math.sin(OBLIQUITY) + z * Math.cos(OBLIQUITY);

  let lambdaDeg = Math.atan2(yEcliptic, x) / DEG_TO_RAD;
  if (lambdaDeg < 0) {
    lambdaDeg += 360;
  }
  const betaDeg = Math.asin(clamp(zEcliptic, -1, 1)) / DEG_TO_RAD;

  return { lambdaDeg, betaDeg };
}

/**
 * Polar annular projection.
 *
 * λ = 0° is at the top; λ increases clockwise. Positive ecliptic latitude
 * moves inward toward the north ecliptic pole, negative latitude moves outward.
 */
export function projectEcliptic(lambdaDeg: number, betaDeg: number): ProjectedPoint {
  const angleRad = (90 - lambdaDeg) * DEG_TO_RAD;
  const radius = ECLIPTIC_RING_RADIUS - betaDeg * RADIAL_SCALE;

  return {
    x: radius * Math.cos(angleRad),
    y: -radius * Math.sin(angleRad),
    radius,
    angleRad,
    lambdaDeg,
    betaDeg,
  };
}

export function projectRaDec(raHours: number, decDeg: number): ProjectedPoint {
  const { lambdaDeg, betaDeg } = equatorialToEcliptic(raHours, decDeg);
  return projectEcliptic(lambdaDeg, betaDeg);
}

export function starRadius(magnitude: number): number {
  // Bright stars grow gently; faint stars remain visible but subordinate.
  return clamp(2.65 - (magnitude - 1) * 0.31, 0.55, 2.7);
}

export function starOpacity(magnitude: number): number {
  return clamp(0.95 - Math.max(0, magnitude - 1) * 0.075, 0.36, 0.95);
}
