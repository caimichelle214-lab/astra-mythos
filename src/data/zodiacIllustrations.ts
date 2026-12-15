/**
 * Project-supplied public zodiac artwork.
 *
 * These files live at the root of public/ and are referenced by their
 * root-relative browser paths. The original AI-generated illustration files
 * remain in public/ but are no longer referenced by the site.
 */
export interface ZodiacIllustration {
  constellationId: string;
  path: string;
  filename: string;
  width: number;
  height: number;
  alt: string;
  archive: string;
}

const illustration = (
  constellationId: string,
  filename: string,
  width: number,
  height: number,
  alt: string,
): ZodiacIllustration => ({
  constellationId,
  path: `${import.meta.env.BASE_URL}${filename}`,
  filename,
  width,
  height,
  alt,
  archive: 'public',
});

export const ZODIAC_ILLUSTRATIONS: Record<string, ZodiacIllustration> = {
  aries: illustration(
    'aries',
    'Aries_Painting.jpeg',
    480,
    640,
    'Roman fresco of a figure riding the golden-fleeced ram across the sea.',
  ),
  taurus: illustration(
    'taurus',
    'Taurus_Painting_cropped.jpeg',
    405,
    385,
    'Greek black-figure vase painting of a bull with a draped figure.',
  ),
  gemini: illustration(
    'gemini',
    'Gemini_Painting.jpeg',
    713,
    429,
    'Classical painting of two horsemen with spears and hunting dogs.',
  ),
  cancer: illustration(
    'cancer',
    'Cancer_image.jpeg',
    374,
    534,
    'Historical star chart of Cancer, the crab.',
  ),
  leo: illustration(
    'leo',
    'Leo_image.jpeg',
    536,
    270,
    'Greek vase painting of Heracles wrestling the Nemean Lion.',
  ),
  virgo: illustration(
    'virgo',
    'Virgo_Painting.jpeg',
    399,
    501,
    'Allegorical painting of a woman holding scales.',
  ),
  libra: illustration(
    'libra',
    'Libra_Painting.jpeg',
    403,
    496,
    'Medieval manuscript illumination of a figure holding a balance.',
  ),
  scorpius: illustration(
    'scorpius',
    'Scorpion_Painting.jpeg',
    300,
    313,
    'Illustration of Artemis and Orion with a scorpion.',
  ),
  sagittarius: illustration(
    'sagittarius',
    'Sagittarius_Painting.jpeg',
    300,
    337,
    'Medieval illustration of an archer-centaur drawing a bow.',
  ),
  capricornus: illustration(
    'capricornus',
    'Capricorn_image.jpeg',
    662,
    463,
    'Historical star chart of Capricornus, the sea-goat.',
  ),
  aquarius: illustration(
    'aquarius',
    'Aquarius_image.jpeg',
    554,
    554,
    'Vintage Aquarius illustration of a water-bearer.',
  ),
  pisces: illustration(
    'pisces',
    'Pisces_Painting.jpeg',
    553,
    553,
    'Medieval manuscript illumination of two fishes joined by a cord.',
  ),
};
