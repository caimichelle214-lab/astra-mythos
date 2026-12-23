import { useRef, type CSSProperties, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent } from 'react';
import type { ConstellationProfile } from '../../types/data';
import { useLanguage } from '../../i18n/LanguageContext';
import { constellationName } from '../../lib/mythology';
import { fillCardCopy, useCardCopy } from '../../i18n/cards';
import { ZodiacCardBack, ZodiacCardFace } from './ZodiacCardFace';

interface CardDeckProps {
  cardIds: string[];
  profilesById: Map<string, ConstellationProfile>;
  selectedCardId: string | null;
  placeholderProfile: ConstellationProfile;
  highlightCardId?: string | null;
  revealCardId?: string | null;
  onOpen: (cardId: string) => void;
  onPrevious: () => void;
  onNext: () => void;
}

interface DragState {
  pointerId: number;
  startX: number;
  lastX: number;
  active: boolean;
}

type CardSlotStyle = CSSProperties & {
  '--x': number;
  '--y': number;
  '--rot': string;
  '--scale': number;
};

const OFFSET_UNITS = [0, 1.0, 1.9, 2.65, 3.25, 3.7, 4.0, 4.2];

function circularOffset(index: number, selectedIndex: number, length: number): number {
  if (length <= 1) return 0;
  let offset = index - selectedIndex;
  if (offset > length / 2) offset -= length;
  if (offset < -length / 2) offset += length;
  return offset;
}

/**
 * One overlapping physical-card album with exactly one card per constellation.
 * Clicking any card opens its enlarged view; dragging/swiping or the arrows
 * move the selected card. Both actions use the same twelve-card collection.
 */
export function CardDeck({
  cardIds,
  profilesById,
  selectedCardId,
  placeholderProfile,
  highlightCardId = null,
  revealCardId = null,
  onOpen,
  onPrevious,
  onNext,
}: CardDeckProps) {
  const t = useCardCopy();
  const { language } = useLanguage();
  const deckRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<DragState | null>(null);
  const suppressClickRef = useRef(false);

  const selectedIndex = Math.max(
    0,
    cardIds.findIndex((cardId) => cardId === selectedCardId),
  );
  const selectedCardIdValue = cardIds[selectedIndex] ?? null;
  const selectedProfile = selectedCardIdValue
    ? profilesById.get(selectedCardIdValue) ?? null
    : null;

  const resetDragVisuals = () => {
    if (deckRef.current) {
      deckRef.current.classList.remove('is-dragging');
      deckRef.current.style.removeProperty('--drag-x');
    }
  };

  const endDrag = (event?: ReactPointerEvent<HTMLDivElement>, cancelled = false) => {
    const drag = dragRef.current;
    if (!drag) return;
    if (event && event.pointerId !== drag.pointerId) return;
    if (event?.currentTarget.hasPointerCapture?.(drag.pointerId)) {
      event.currentTarget.releasePointerCapture(drag.pointerId);
    }
    const dx = drag.lastX - drag.startX;
    if (drag.active) {
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 80);
      if (!cancelled && Math.abs(dx) >= 42) {
        if (dx < 0) onNext();
        else onPrevious();
      }
    }
    dragRef.current = null;
    resetDragVisuals();
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      lastX: event.clientX,
      active: false,
    };
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    drag.lastX = event.clientX;
    const dx = drag.lastX - drag.startX;
    if (!drag.active && Math.abs(dx) > 7) {
      drag.active = true;
      deckRef.current?.classList.add('is-dragging');
      deckRef.current?.setPointerCapture?.(event.pointerId);
    }
    if (drag.active) {
      event.preventDefault();
      const clamped = Math.max(-160, Math.min(160, dx));
      deckRef.current?.style.setProperty('--drag-x', `${clamped * 0.38}px`);
    }
  };

  const handleClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (!suppressClickRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClickRef.current = false;
  };

  if (cardIds.length === 0) {
    return (
      <div className="card-deck card-deck--empty" aria-label={t('deckLabel')}>
        <div className="card-deck__empty-card" aria-hidden="true">
          <ZodiacCardBack profile={placeholderProfile} placeholder className="card-artwork" />
        </div>
        <div className="card-deck__empty-copy">
          <p>{t('deckEmptyTitle')}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={deckRef}
      className="card-deck"
      role="group"
      aria-label={t('deckLabel')}
      onClickCapture={handleClickCapture}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={(event) => endDrag(event, true)}
    >
      <div className="card-deck__halo" aria-hidden="true" />
      <div className="card-deck__fan">
        {cardIds.map((cardId, index) => {
          const profile = profilesById.get(cardId);
          if (!profile) return null;
          const offset = circularOffset(index, selectedIndex, cardIds.length);
          const abs = Math.abs(offset);
          const isSelected = index === selectedIndex;
          const x =
            Math.sign(offset) *
            (OFFSET_UNITS[Math.min(abs, OFFSET_UNITS.length - 1)] +
              (abs > 7 ? (abs - 7) * 0.12 : 0));
          const style: CardSlotStyle = {
            '--x': x,
            '--y': isSelected ? 0 : 0.08 + abs * 0.105,
            '--rot': `${Math.max(-9, Math.min(9, offset * 1.45))}deg`,
            '--scale': isSelected ? 1.06 : Math.max(0.78, 0.93 - Math.max(0, abs - 1) * 0.025),
            zIndex: isSelected ? 100 : 100 - abs * 6,
          };
          const name = constellationName(profile, language);
          const label = fillCardCopy(t('openCardLabel'), { name });
          return (
            <button
              key={cardId}
              type="button"
              className={`card-deck__slot${isSelected ? ' is-selected' : ''}${highlightCardId === cardId ? ' is-highlighted' : ''}${revealCardId === cardId ? ' is-revealing' : ''}`}
              style={style}
              aria-label={label}
              onClick={() => onOpen(cardId)}
            >
              <span className="physical-card">
                <ZodiacCardFace profile={profile} className="card-artwork" />
              </span>
            </button>
          );
        })}
      </div>

      <div className="card-deck__controls" aria-label={t('deckControls')}>
        <button
          type="button"
          className="card-deck__arrow card-deck__arrow--prev"
          onClick={onPrevious}
          disabled={cardIds.length < 2}
          aria-label={t('previousCard')}
        >
          <span aria-hidden="true">‹</span>
        </button>
        <div className="card-deck__caption" aria-live="polite">
          <span className="card-deck__position">
            {selectedIndex + 1} / {cardIds.length}
          </span>
          <strong>
            {selectedProfile ? constellationName(selectedProfile, language) : ''}
          </strong>
        </div>
        <button
          type="button"
          className="card-deck__arrow card-deck__arrow--next"
          onClick={onNext}
          disabled={cardIds.length < 2}
          aria-label={t('nextCard')}
        >
          <span aria-hidden="true">›</span>
        </button>
        <button
          type="button"
          className="button card-deck__open"
          onClick={() => selectedCardIdValue && onOpen(selectedCardIdValue)}
          disabled={!selectedCardIdValue}
        >
          {t('openCard')}
        </button>
      </div>
    </div>
  );
}
