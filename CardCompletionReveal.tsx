import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { ConstellationProfile } from '../../types/data';
import { ZODIAC_CARD_ILLUSTRATIONS } from '../../data/zodiacCardIllustrations';
import { useLanguage } from '../../i18n/LanguageContext';
import { constellationName } from '../../lib/mythology';
import { fillCardCopy, useCardCopy } from '../../i18n/cards';

interface CardCompletionRevealProps {
  awardedIds: string[];
  profilesById: Map<string, ConstellationProfile>;
  onClose: () => void;
}

export function CardCompletionReveal({
  awardedIds,
  profilesById,
  onClose,
}: CardCompletionRevealProps) {
  const t = useCardCopy();
  const { language } = useLanguage();
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const previousFocus = useRef<Element | null>(null);

  useEffect(() => {
    previousFocus.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus.current instanceof HTMLElement) previousFocus.current.focus();
    };
  }, [onClose]);

  const profiles = awardedIds
    .map((id) => profilesById.get(id))
    .filter((profile): profile is ConstellationProfile => Boolean(profile));
  if (profiles.length === 0) return null;

  return createPortal(
    <div
      className="card-reveal"
      role="presentation"
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="card-reveal__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="card-reveal-title"
      >
        <div className="card-reveal__glow" aria-hidden="true" />
        <div className="card-reveal__spark card-reveal__spark--one" aria-hidden="true">✦</div>
        <div className="card-reveal__spark card-reveal__spark--two" aria-hidden="true">✦</div>

        <p className="eyebrow card-reveal__eyebrow">{t('revealEyebrow')}</p>
        <h2 id="card-reveal-title">{t('revealTitle')}</h2>
        <p className="card-reveal__lede">{t('revealBody')}</p>

        <div className="card-reveal__fan" aria-label={t('revealAwardedAria')}>
          {profiles.map((profile, index) => {
            const art = ZODIAC_CARD_ILLUSTRATIONS[profile.id];
            const count = profiles.length;
            const midpoint = (count - 1) / 2;
            const offset = index - midpoint;
            const angle = count > 1 ? (offset / Math.max(1, midpoint)) * Math.min(14, count * 1.6) : 0;
            const lift = Math.abs(offset) * Math.min(8, 2 + count * 0.5);
            return (
              <figure
                key={profile.id}
                className="card-reveal__card"
                style={{
                  transform: `translateY(${lift}px) rotate(${angle}deg)`,
                  zIndex: 100 - Math.abs(offset) * 3,
                }}
              >
                {art ? (
                  <img
                    src={art.path}
                    alt={fillCardCopy(t('revealCardAlt'), {
                      name: constellationName(profile, language),
                    })}
                  />
                ) : (
                  <span aria-hidden="true">✦</span>
                )}
              </figure>
            );
          })}
        </div>

        <p className="card-reveal__awarded">
          {profiles.length === 1
            ? t('revealAwardedOne')
            : fillCardCopy(t('revealAwarded'), { n: profiles.length })}
        </p>
        <p className="card-reveal__completion" lang="en">
          All twelve constellations collected! Keep exploring your celestial collection.
        </p>
        <p className="card-reveal__completion" lang="zh-Hans">
          十二星座已集齐！继续探索你的星空收藏。
        </p>

        <button
          ref={closeRef}
          type="button"
          className="button card-reveal__continue"
          onClick={onClose}
        >
          {t('revealContinue')}
        </button>
      </div>
    </div>,
    document.body,
  );
}
