import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { ConstellationProfile } from '../../types/data';
import { useLanguage } from '../../i18n/LanguageContext';
import { constellationName } from '../../lib/mythology';
import { fillCardCopy, useCardCopy } from '../../i18n/cards';
import { saveCardSvg } from '../../lib/cardExport';
import { ZODIAC_CARD_ILLUSTRATIONS } from '../../data/zodiacCardIllustrations';
import { ZodiacCardBack, ZodiacCardFace } from './ZodiacCardFace';

interface CardViewerProps {
  cardIds: string[];
  profilesById: Map<string, ConstellationProfile>;
  cardId: string;
  onClose: () => void;
  onSelectCard: (cardId: string) => void;
}

type SaveState = 'idle' | 'working' | 'downloaded' | 'shared' | 'cancelled' | 'error';

interface Point {
  x: number;
  y: number;
}

interface ZoomState {
  scale: number;
  x: number;
  y: number;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 4;

function distance(a: Point, b: Point): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function midpoint(a: Point, b: Point): Point {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

export function CardViewer({
  cardIds,
  profilesById,
  cardId,
  onClose,
  onSelectCard,
}: CardViewerProps) {
  const t = useCardCopy();
  const { language } = useLanguage();
  const cardIndex = cardIds.indexOf(cardId);
  const profile = profilesById.get(cardId) ?? null;
  const [flipped, setFlipped] = useState(false);
  const [saveState, setSaveState] = useState<SaveState>('idle');
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [maxZoom, setMaxZoom] = useState(MAX_ZOOM);
  const frontRef = useRef<SVGSVGElement | null>(null);
  const backRef = useRef<SVGSVGElement | null>(null);
  const backButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocus = useRef<Element | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const scaleRef = useRef(1);
  const offsetRef = useRef({ x: 0, y: 0 });
  const pointersRef = useRef(new Map<number, Point>());
  const pinchStateRef = useRef<{ distance: number; midpoint: Point } | null>(null);
  const panStateRef = useRef<{ start: Point; offset: Point } | null>(null);
  const lastGestureAtRef = useRef(0);

  const clamp = (value: number, min: number, max: number) =>
    Math.min(max, Math.max(min, value));

  const clampOffset = useCallback((x: number, y: number, zoom: number) => {
    const stage = stageRef.current;
    const card = cardRef.current;
    if (!stage || !card) return { x: 0, y: 0 };
    const maxX = Math.max(0, (card.offsetWidth * zoom - stage.clientWidth) / 2);
    const maxY = Math.max(0, (card.offsetHeight * zoom - stage.clientHeight) / 2);
    return {
      x: clamp(x, -maxX, maxX),
      y: clamp(y, -maxY, maxY),
    };
  }, []);

  const applyZoom = useCallback((newScale: number, newOffset: { x: number; y: number }) => {
    scaleRef.current = newScale;
    offsetRef.current = newOffset;
    setScale(newScale);
    setOffset(newOffset);
  }, []);

  const zoomTo = useCallback(
    (requestedScale: number, focal?: Point) => {
      const nextScale = clamp(requestedScale, MIN_ZOOM, maxZoom);
      const previousScale = scaleRef.current;
      const previousOffset = offsetRef.current;
      if (Math.abs(nextScale - previousScale) < 0.0001) return;

      const stage = stageRef.current;
      const rect = stage?.getBoundingClientRect();
      const centerX = rect ? rect.left + rect.width / 2 : 0;
      const centerY = rect ? rect.top + rect.height / 2 : 0;
      const focalX = focal ? focal.x - centerX : 0;
      const focalY = focal ? focal.y - centerY : 0;
      const ratio = nextScale / previousScale;
      const nextOffset = clampOffset(
        focalX - (focalX - previousOffset.x) * ratio,
        focalY - (focalY - previousOffset.y) * ratio,
        nextScale,
      );
      applyZoom(nextScale, nextOffset);
    },
    [applyZoom, clampOffset, maxZoom],
  );

  const zoomBy = useCallback(
    (factor: number, focal?: Point) => {
      zoomTo(scaleRef.current * factor, focal);
    },
    [zoomTo],
  );

  const resetZoom = useCallback(() => {
    applyZoom(1, { x: 0, y: 0 });
  }, [applyZoom]);

  useEffect(() => {
    previousFocus.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    backButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      if (previousFocus.current instanceof HTMLElement) {
        previousFocus.current.focus();
      }
    };
  }, []);

  useEffect(() => {
    setFlipped(false);
    setSaveState('idle');
    resetZoom();
  }, [cardId, resetZoom]);

  useEffect(() => {
    setSaveState('idle');
  }, [flipped]);

  useEffect(() => {
    const card = cardRef.current;
    const art = ZODIAC_CARD_ILLUSTRATIONS[cardId];
    if (!card || !art) return;
    const updateMax = () => {
      const fittedWidth = card.offsetWidth;
      const nativeLimit = fittedWidth > 0 ? art.width / fittedWidth : MAX_ZOOM;
      const nextMax = clamp(nativeLimit, 1.25, MAX_ZOOM);
      setMaxZoom(nextMax);
      if (scaleRef.current > nextMax) {
        applyZoom(nextMax, clampOffset(offsetRef.current.x, offsetRef.current.y, nextMax));
      } else {
        const clampedOffset = clampOffset(offsetRef.current.x, offsetRef.current.y, scaleRef.current);
        if (clampedOffset.x !== offsetRef.current.x || clampedOffset.y !== offsetRef.current.y) {
          applyZoom(scaleRef.current, clampedOffset);
        }
      }
    };
    updateMax();
    window.addEventListener('resize', updateMax);
    return () => window.removeEventListener('resize', updateMax);
  }, [applyZoom, cardId, clampOffset]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) < 0.01) return;
      event.preventDefault();
      const delta = clamp(event.deltaY, -80, 80);
      const factor = Math.exp(-delta * 0.0015);
      zoomBy(factor, { x: event.clientX, y: event.clientY });
    };
    stage.addEventListener('wheel', onWheel, { passive: false });
    return () => stage.removeEventListener('wheel', onWheel);
  }, [zoomBy]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key === '+' || event.key === '=') {
        event.preventDefault();
        zoomBy(1.25);
        return;
      }
      if (event.key === '-') {
        event.preventDefault();
        zoomBy(0.8);
        return;
      }
      if (event.key === '0') {
        event.preventDefault();
        resetZoom();
        return;
      }
      if (cardIds.length < 2) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onSelectCard(cardIds[(cardIndex - 1 + cardIds.length) % cardIds.length]);
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        onSelectCard(cardIds[(cardIndex + 1) % cardIds.length]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cardIds, cardIndex, onClose, onSelectCard, resetZoom, zoomBy]);

  useEffect(
    () => () => {
      pointersRef.current.clear();
      pinchStateRef.current = null;
      panStateRef.current = null;
    },
    [],
  );

  const name = profile ? constellationName(profile, language) : '';
  const previous = cardIds[(cardIndex - 1 + cardIds.length) % cardIds.length];
  const next = cardIds[(cardIndex + 1) % cardIds.length];
  const title = fillCardCopy(t('cardViewerTitle'), { name });
  const count = fillCardCopy(t('cardCount'), {
    current: cardIndex + 1,
    total: cardIds.length,
  });

  const handleCardClick = () => {
    if (performance.now() - lastGestureAtRef.current < 260) return;
    setFlipped((value) => !value);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointersRef.current.size === 1) {
      panStateRef.current = {
        start: { x: event.clientX, y: event.clientY },
        offset: { ...offsetRef.current },
      };
      pinchStateRef.current = null;
      return;
    }
    if (pointersRef.current.size === 2) {
      lastGestureAtRef.current = performance.now();
      const [first, second] = [...pointersRef.current.values()];
      pinchStateRef.current = {
        distance: distance(first, second),
        midpoint: midpoint(first, second),
      };
      panStateRef.current = null;
      const stage = stageRef.current;
      stage?.setPointerCapture?.(event.pointerId);
      for (const pointerId of pointersRef.current.keys()) {
        if (pointerId !== event.pointerId) stage?.setPointerCapture?.(pointerId);
      }
    }
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const pointers = pointersRef.current;
    if (!pointers.has(event.pointerId)) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const stage = stageRef.current;

    if (pointers.size >= 2) {
      const [first, second] = [...pointers.values()];
      const nextDistance = distance(first, second);
      const nextMidpoint = midpoint(first, second);
      const previousPinch = pinchStateRef.current;
      if (previousPinch && previousPinch.distance > 0) {
        const ratio = nextDistance / previousPinch.distance;
        if (Math.abs(ratio - 1) > 0.001) {
          zoomBy(ratio, nextMidpoint);
        }
        const dx = nextMidpoint.x - previousPinch.midpoint.x;
        const dy = nextMidpoint.y - previousPinch.midpoint.y;
        if (Math.abs(dx) + Math.abs(dy) > 0.5) {
          const movedOffset = clampOffset(
            offsetRef.current.x + dx,
            offsetRef.current.y + dy,
            scaleRef.current,
          );
          applyZoom(scaleRef.current, movedOffset);
        }
        if (Math.abs(ratio - 1) > 0.001 || Math.abs(dx) + Math.abs(dy) > 0.5) {
          lastGestureAtRef.current = performance.now();
        }
      }
      pinchStateRef.current = { distance: nextDistance, midpoint: nextMidpoint };
      return;
    }

    const pan = panStateRef.current;
    if (scaleRef.current <= 1.001 || !pan) {
      return;
    }
    const dx = event.clientX - pan.start.x;
    const dy = event.clientY - pan.start.y;
    if (Math.abs(dx) + Math.abs(dy) < 2) return;
    lastGestureAtRef.current = performance.now();
    if (!stage?.hasPointerCapture(event.pointerId)) {
      stage?.setPointerCapture?.(event.pointerId);
    }
    setIsPanning(true);
    const movedOffset = clampOffset(
      pan.offset.x + dx,
      pan.offset.y + dy,
      scaleRef.current,
    );
    applyZoom(scaleRef.current, movedOffset);
  };

  const releasePointer = (event: React.PointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(event.pointerId);
    if (pointersRef.current.size < 2) pinchStateRef.current = null;
    if (pointersRef.current.size === 1) {
      const [pointer] = [...pointersRef.current.values()];
      panStateRef.current = {
        start: pointer,
        offset: { ...offsetRef.current },
      };
    } else if (pointersRef.current.size === 0) {
      panStateRef.current = null;
      setIsPanning(false);
    }
  };

  const handleSave = async () => {
    if (!profile) return;
    const faceRef = flipped ? backRef.current : frontRef.current;
    if (!faceRef || saveState === 'working') return;
    setSaveState('working');
    const filename = `ASTRA_MYTHOS_Zodiac_${String(profile.traditionalZodiacOrder).padStart(2, '0')}_${profile.iau.name}${flipped ? '_back' : ''}.png`;
    try {
      const result = await saveCardSvg(faceRef, filename, `ASTRA MYTHOS — ${name}`);
      setSaveState(result === 'shared' ? 'shared' : result);
    } catch {
      setSaveState('error');
    }
  };

  const statusText =
    saveState === 'working'
      ? t('saving')
      : saveState === 'downloaded'
        ? t('saved')
        : saveState === 'shared'
          ? `${t('saved')} ${t('saveShareHint')}`
          : saveState === 'cancelled'
            ? t('saveCancelled')
            : saveState === 'error'
              ? t('saveError')
              : '';

  const zoomLabel = fillCardCopy(t('zoomLevel'), { n: Math.round(scale * 100) });

  if (!profile) return null;

  return createPortal(
    <div className="card-viewer" role="presentation">
      <div
        className="card-viewer__panel"
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <header className="card-viewer__top">
          <button
            ref={backButtonRef}
            type="button"
            className="card-viewer__back"
            onClick={onClose}
            aria-label={t('backToAlbum')}
          >
            <span aria-hidden="true">←</span>
            <span>{t('backToAlbum')}</span>
          </button>
          <h2>{name}</h2>
          <div className="card-viewer__top-actions">
            <button
              type="button"
              className="card-viewer__arrow"
              onClick={() => previous && onSelectCard(previous)}
              disabled={cardIds.length < 2}
              aria-label={t('previousCard')}
            >
              <span aria-hidden="true">‹</span>
            </button>
            <span className="card-viewer__count">{count}</span>
            <button
              type="button"
              className="card-viewer__arrow"
              onClick={() => next && onSelectCard(next)}
              disabled={cardIds.length < 2}
              aria-label={t('nextCard')}
            >
              <span aria-hidden="true">›</span>
            </button>
          </div>
        </header>

        <div
          ref={stageRef}
          className={`card-viewer__stage${scale > 1.001 ? ' is-zoomed' : ''}${isPanning ? ' is-panning' : ''}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={releasePointer}
          onPointerCancel={releasePointer}
        >
          <div
            className="card-viewer__zoom"
            style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})` }}
          >
            <button
              ref={cardRef}
              type="button"
              className={`card-viewer__card${flipped ? ' is-flipped' : ''}`}
              onClick={handleCardClick}
              aria-label={t('flipCard')}
              aria-pressed={flipped}
            >
              <span className="card-viewer__card-inner">
                <span className="card-viewer__face card-viewer__face--front">
                  <ZodiacCardFace ref={frontRef} profile={profile} className="card-artwork" />
                </span>
                <span className="card-viewer__face card-viewer__face--back">
                  <ZodiacCardBack ref={backRef} profile={profile} className="card-artwork" />
                </span>
              </span>
            </button>
          </div>
        </div>

        <footer className="card-viewer__actions">
          <div className="card-viewer__zoom-controls" role="group" aria-label={t('zoomControls')}>
            <button
              type="button"
              className="card-viewer__zoom-button"
              onClick={() => zoomBy(0.8)}
              disabled={scale <= MIN_ZOOM + 0.001}
              aria-label={t('zoomOut')}
              title={t('zoomOut')}
            >
              −
            </button>
            <span className="card-viewer__zoom-level" aria-label={zoomLabel}>
              {Math.round(scale * 100)}%
            </span>
            <button
              type="button"
              className="card-viewer__zoom-button"
              onClick={() => zoomBy(1.25)}
              disabled={scale >= maxZoom - 0.001}
              aria-label={t('zoomIn')}
              title={t('zoomIn')}
            >
              +
            </button>
            <button
              type="button"
              className="card-viewer__zoom-reset"
              onClick={resetZoom}
              disabled={scale <= MIN_ZOOM + 0.001}
            >
              {t('zoomReset')}
            </button>
          </div>
          <div className="card-viewer__view-controls">
            <button
              type="button"
              className="button button--ghost button--small card-viewer__flip"
              onClick={() => setFlipped((value) => !value)}
            >
              {flipped ? t('showFront') : t('showBack')}
            </button>
            <button
              type="button"
              className="button card-viewer__save"
              onClick={handleSave}
              disabled={saveState === 'working'}
            >
              {saveState === 'working' ? t('saving') : t('saveCardBoth')}
            </button>
          </div>
        </footer>
        <p className="card-viewer__status" aria-live="polite">
          {statusText}
        </p>
      </div>
    </div>,
    document.body,
  );
}
