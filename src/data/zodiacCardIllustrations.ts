/**
 * Card-only asset registry for the Zodiac Card Collection.
 *
 * The twelve approved, completed card fronts (1536 × 2304, 2:3) are served
 * from a dedicated public folder. They are deliberately separate from
 * `zodiacIllustrations.ts`, which supplies the original constellation detail
 * pages, so the card collection cannot change those pages or their artwork.
 */
export interface ZodiacCardIllustration {
  id: string;
  filename: string;
  path: string;
  width: number;
  height: number;
  alt: string;
}

const cardArtwork = (
  id: string,
  filename: string,
  alt: string,
): ZodiacCardIllustration => ({
  id,
  filename,
  path: `${import.meta.env.BASE_URL}images/zodiac/cards/${filename}`,
  width: 1536,
  height: 2304,
  alt,
});

export const ZODIAC_CARD_IDS = [
  'aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo',
  'libra', 'scorpius', 'sagittarius', 'capricornus', 'aquarius', 'pisces',
] as const;

/** Shared ornamental frame used by the card backs and the classic back plate. */
export const ZODIAC_CARD_FRAME_PATH = `${import.meta.env.BASE_URL}边框-transparent.png`;

export const ZODIAC_CARD_ILLUSTRATIONS: Record<string, ZodiacCardIllustration> = {
  aries: cardArtwork(
    'aries',
    'ASTRA_MYTHOS_01_Aries_Card.png',
    'Aries card: the golden-fleeced ram beside a crimson-cloaked youth, with the stars of Aries.',
  ),
  taurus: cardArtwork(
    'taurus',
    'ASTRA_MYTHOS_02_Taurus_Card.png',
    'Taurus card: a serene figure with the white Taurus bull beneath the constellation.',
  ),
  gemini: cardArtwork(
    'gemini',
    'ASTRA_MYTHOS_03_Gemini_Card.png',
    'Gemini card: Castor and Pollux side by side under the constellation of the Twins.',
  ),
  cancer: cardArtwork(
    'cancer',
    'ASTRA_MYTHOS_04_Cancer_Card.png',
    'Cancer card: a luminous woman with the crab, beneath Cancer’s constellation.',
  ),
  leo: cardArtwork(
    'leo',
    'ASTRA_MYTHOS_05_Leo_Card.png',
    'Leo card: a crowned hero with the golden lion, with Leo’s stars above.',
  ),
  virgo: cardArtwork(
    'virgo',
    'ASTRA_MYTHOS_06_Virgo_Card.png',
    'Virgo card: the Maiden bearing sheaves of wheat and lilies.',
  ),
  libra: cardArtwork(
    'libra',
    'ASTRA_MYTHOS_07_Libra_Card.png',
    'Libra card: the celestial figure holding the balanced scales.',
  ),
  scorpius: cardArtwork(
    'scorpius',
    'ASTRA_MYTHOS_08_Scorpio_Card.png',
    'Scorpio card: the great scorpion beneath the starry constellation.',
  ),
  sagittarius: cardArtwork(
    'sagittarius',
    'ASTRA_MYTHOS_09_Sagittarius_Card.png',
    'Sagittarius card: the archer-centaur drawing a bow beneath the stars.',
  ),
  capricornus: cardArtwork(
    'capricornus',
    'ASTRA_MYTHOS_10_Capricorn_Card.png',
    'Capricorn card: the sea-goat rising through clouds under the constellation.',
  ),
  aquarius: cardArtwork(
    'aquarius',
    'ASTRA_MYTHOS_11_Aquarius_Card.png',
    'Aquarius card: the Water Bearer pouring a luminous stream from an urn.',
  ),
  pisces: cardArtwork(
    'pisces',
    'ASTRA_MYTHOS_12_Pisces_Card.png',
    'Pisces card: two luminous fish circling each other in the night sky.',
  ),
};
