/**
 * Static constellation charts supplied with the project.
 *
 * The twelve source JPEGs live in public/静态星图/. They are copied to
 * public/images/constellation-charts/ with normalized constellation filenames.
 */
export interface StaticStarChart {
  constellationId: string;
  path: string;
  filename: string;
  width: number;
  height: number;
  alt: string;
  sourceArchive: string;
}

const chart = (
  constellationId: string,
  filename: string,
  width: number,
  height: number,
  alt: string,
): StaticStarChart => ({
  constellationId,
  path: `${import.meta.env.BASE_URL}images/constellation-charts/${filename}`,
  filename,
  width,
  height,
  alt,
  sourceArchive: 'public/静态星图',
});

export const STATIC_STAR_CHARTS: Record<string, StaticStarChart> = {
  aries: chart(
    'aries',
    'aries.jpeg',
    570,
    461,
    'Historical printed star chart of Aries, the ram.',
  ),
  taurus: chart(
    'taurus',
    'taurus.jpeg',
    497,
    402,
    'Historical printed star chart of Taurus, the bull.',
  ),
  gemini: chart(
    'gemini',
    'gemini.jpeg',
    519,
    385,
    'Historical printed star chart of Gemini, the twins.',
  ),
  cancer: chart(
    'cancer',
    'cancer.jpeg',
    569,
    456,
    'Historical printed star chart of Cancer, the crab.',
  ),
  leo: chart(
    'leo',
    'leo.jpeg',
    554,
    554,
    'Historical printed star chart of Leo, the lion.',
  ),
  virgo: chart(
    'virgo',
    'virgo.jpeg',
    569,
    456,
    'Historical printed star chart of Virgo, the maiden.',
  ),
  libra: chart(
    'libra',
    'libra.jpeg',
    374,
    280,
    'Historical printed star chart of Libra, the scales.',
  ),
  scorpius: chart(
    'scorpius',
    'scorpius.jpeg',
    663,
    461,
    'Historical printed star chart of Scorpius, the scorpion.',
  ),
  sagittarius: chart(
    'sagittarius',
    'sagittarius.jpeg',
    600,
    418,
    'Historical printed star chart of Sagittarius, the archer.',
  ),
  capricornus: chart(
    'capricornus',
    'capricornus.jpeg',
    319,
    240,
    'Historical printed star chart of Capricornus, the sea-goat.',
  ),
  aquarius: chart(
    'aquarius',
    'aquarius.jpeg',
    250,
    202,
    'Historical printed star chart of Aquarius, the water-bearer.',
  ),
  pisces: chart(
    'pisces',
    'pisces.jpeg',
    494,
    404,
    'Historical printed star chart of Pisces, the fishes.',
  ),
};
