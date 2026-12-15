import { Link } from 'react-router-dom';
import type { ConstellationProfile } from '../types/data';
import { ZODIAC_GLYPHS } from '../data/zodiacGlyphs';
import { MiniConstellation } from './MiniConstellation';

interface ZodiacCardProps {
  profile: ConstellationProfile;
  index: number;
}

export function ZodiacCard({ profile, index }: ZodiacCardProps) {
  const glyph = ZODIAC_GLYPHS[profile.id] ?? '✦';
  const starCount = profile.astronomy.region.starCountHyg.toLocaleString('en-US');
  const brightCount = profile.astronomy.region.starsBrighterThan6.toLocaleString('en-US');

  return (
    <Link
      className="zodiac-card"
      to={profile.route}
      aria-label={`Open ${profile.iau.name}, ${profile.iau.englishName}`}
      style={{ animationDelay: `${index * 45}ms` }}
    >
      <div className="zodiac-card__art">
        <MiniConstellation profile={profile} />
        <span className="zodiac-card__glyph" aria-hidden="true">
          {glyph}
        </span>
      </div>
      <div className="zodiac-card__body">
        <div className="zodiac-card__kicker">
          <span>{profile.iau.abbreviation}</span>
          <span>{String(profile.traditionalZodiacOrder).padStart(2, '0')}</span>
        </div>
        <h3>{profile.iau.name}</h3>
        <p className="zodiac-card__epithet">{profile.iau.englishName}</p>
        <p className="zodiac-card__stats">
          {starCount} HYG stars <span aria-hidden="true">·</span> {brightCount} brighter
          than mag 6
        </p>
        <span className="zodiac-card__cta">
          Open profile <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}
