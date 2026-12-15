import { ZODIAC_GLYPHS } from '../data/zodiacGlyphs';

const ZODIAC_ORDER = [
  'aries',
  'taurus',
  'gemini',
  'cancer',
  'leo',
  'virgo',
  'libra',
  'scorpius',
  'sagittarius',
  'capricornus',
  'aquarius',
  'pisces',
];

export function ZodiacOrb() {
  return (
    <div className="zodiac-orb" aria-hidden="true">
      <div className="zodiac-orb__halo" />
      <div className="zodiac-orb__ring zodiac-orb__ring--outer" />
      <div className="zodiac-orb__ring zodiac-orb__ring--middle" />
      <div className="zodiac-orb__ring zodiac-orb__ring--inner" />
      {ZODIAC_ORDER.map((id, index) => {
        const angle = index * 30;
        return (
          <div
            key={id}
            className="zodiac-orb__arm"
            style={{ transform: `rotate(${angle}deg)` }}
          >
            <span
              className="zodiac-orb__glyph"
              style={{ transform: `translateX(-50%) rotate(${-angle}deg)` }}
            >
              {ZODIAC_GLYPHS[id]}
            </span>
          </div>
        );
      })}
      <div className="zodiac-orb__core">
        <span className="zodiac-orb__core-star">✦</span>
      </div>
    </div>
  );
}
