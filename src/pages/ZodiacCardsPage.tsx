import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { loadConstellations } from '../data/loaders';
import { useAsyncData } from '../hooks/useAsyncData';
import { useLanguage } from '../i18n/LanguageContext';
import {
  clearCardWish,
  clearStoredCardCollection,
  drawCard,
  emptyCardCollection,
  isCollectionComplete,
  readCardCollection,
  selectCardWish,
  writeCardCollection,
  type CardCollectionState,
  type CardDrawOutcome,
} from '../lib/cardCollection';
import { ZODIAC_CARD_IDS } from '../data/zodiacCardIllustrations';
import { constellationName } from '../lib/mythology';
import {
  CARD_COMPLETION_MESSAGE,
  CARD_DUPLICATE_NOTICE,
  fillCardCopy,
  useCardCopy,
} from '../i18n/cards';
import { CardDeck } from '../components/cards/CardDeck';
import { CardViewer } from '../components/cards/CardViewer';
import { CardCompletionReveal } from '../components/cards/CardCompletionReveal';

type DeckCue = {
  kind: 'new' | 'duplicate';
  cardId: string;
  nonce: number;
};

function outcomeMessage(
  outcome: CardDrawOutcome,
  t: ReturnType<typeof useCardCopy>,
  namesById: Map<string, string>,
): string {
  if (outcome.kind === 'duplicate') return '';
  if (outcome.kind === 'full-collection-guarantee') {
    return outcome.awardedIds.length === 1
      ? t('resultFullGuaranteeOne')
      : fillCardCopy(t('resultFullGuarantee'), { n: outcome.awardedIds.length });
  }
  const name = outcome.drawnId ? namesById.get(outcome.drawnId) ?? '' : '';
  return outcome.kind === 'wish-guarantee'
    ? fillCardCopy(t('resultWishGuarantee'), { name })
    : fillCardCopy(t('resultNew'), { name });
}

export function ZodiacCardsPage() {
  const { status, data, error, retry } = useAsyncData(loadConstellations);
  const { language } = useLanguage();
  const t = useCardCopy();
  const [state, setState] = useState<CardCollectionState>(() =>
    readCardCollection(ZODIAC_CARD_IDS),
  );
  const [lastOutcome, setLastOutcome] = useState<CardDrawOutcome | null>(null);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [reveal, setReveal] = useState<{ awardedIds: string[] } | null>(null);
  const [deckCue, setDeckCue] = useState<DeckCue | null>(null);
  const [duplicateNotice, setDuplicateNotice] = useState(0);
  const cueCounter = useRef(0);

  const profiles = useMemo(
    () =>
      (data?.constellations ?? [])
        .filter((profile) => profile.constellationType === 'zodiac')
        .sort((a, b) => a.traditionalZodiacOrder - b.traditionalZodiacOrder)
        .slice(0, 12),
    [data],
  );
  const profilesById = useMemo(
    () => new Map(profiles.map((profile) => [profile.id, profile])),
    [profiles],
  );
  const namesById = useMemo(
    () => new Map(profiles.map((profile) => [profile.id, constellationName(profile, language)])),
    [profiles, language],
  );
  const selectedCardId =
    state.selectedCardId && state.cardIds.includes(state.selectedCardId)
      ? state.selectedCardId
      : state.cardIds[state.cardIds.length - 1] ?? null;
  const selectedProfile = selectedCardId ? profilesById.get(selectedCardId) ?? null : null;
  const uniqueCount = state.cardIds.length;
  const collectedIds = useMemo(() => new Set(state.cardIds), [state.cardIds]);
  const complete = isCollectionComplete(state, ZODIAC_CARD_IDS);

  useEffect(() => {
    writeCardCollection(state);
  }, [state]);

  // Keep the selected card valid after migration or a repaired save.
  useEffect(() => {
    if (status !== 'success') return;
    if (state.cardIds.length === 0) {
      if (state.selectedCardId !== null) {
        setState((current) => ({ ...current, selectedCardId: null }));
      }
      return;
    }
    if (state.selectedCardId && state.cardIds.includes(state.selectedCardId)) return;
    setState((current) => ({
      ...current,
      selectedCardId: current.cardIds[current.cardIds.length - 1] ?? null,
    }));
  }, [status, state.cardIds, state.selectedCardId]);

  useEffect(() => {
    if (!deckCue) return;
    const timer = window.setTimeout(() => setDeckCue(null), 900);
    return () => window.clearTimeout(timer);
  }, [deckCue]);

  useEffect(() => {
    if (!duplicateNotice) return;
    const timer = window.setTimeout(() => setDuplicateNotice(0), 3200);
    return () => window.clearTimeout(timer);
  }, [duplicateNotice]);

  const moveSelection = (direction: 1 | -1) => {
    if (!state.cardIds.length) return;
    const index = selectedCardId ? state.cardIds.indexOf(selectedCardId) : 0;
    const next = state.cardIds[(index + direction + state.cardIds.length) % state.cardIds.length];
    if (next) setState((current) => ({ ...current, selectedCardId: next }));
  };

  const chooseWish = (targetId: string) => {
    setState((current) =>
      targetId ? selectCardWish(current, targetId, ZODIAC_CARD_IDS) : clearCardWish(current),
    );
    setLastOutcome(null);
  };

  const handleDraw = () => {
    const outcome = drawCard(state, ZODIAC_CARD_IDS);
    setState(outcome.next);
    setLastOutcome(outcome);
    cueCounter.current += 1;

    if (outcome.fullGuaranteeActivated) {
      setDeckCue(null);
      setDuplicateNotice(0);
      setReveal({ awardedIds: outcome.awardedIds });
      return;
    }
    if (outcome.kind === 'duplicate' && outcome.drawnId) {
      setDeckCue({ kind: 'duplicate', cardId: outcome.drawnId, nonce: cueCounter.current });
      setDuplicateNotice((current) => current + 1);
      return;
    }
    setDuplicateNotice(0);
    if (outcome.drawnId) {
      setDeckCue({ kind: 'new', cardId: outcome.drawnId, nonce: cueCounter.current });
    }
  };

  const handleReset = () => {
    if (!window.confirm(t('resetConfirm'))) return;
    clearStoredCardCollection();
    setState(emptyCardCollection());
    setLastOutcome(null);
    setViewerOpen(false);
    setReveal(null);
    setDeckCue(null);
    setDuplicateNotice(0);
  };

  const openViewer = (cardId: string) => {
    setState((current) => ({ ...current, selectedCardId: cardId }));
    setViewerOpen(true);
  };

  const closeViewer = () => setViewerOpen(false);

  const renderConsole = () => (
    <section className="card-console" aria-label={t('albumTitle')}>
      <details className="card-console__help">
        <summary aria-label={t('rulesHelp')} title={t('rulesHelp')}>
          ?
        </summary>
        <div className="card-console__help-panel">
          <strong>{t('rulesHelp')}</strong>
          <p>{t('rulesWish')}</p>
          <p>{t('rulesNoWish')}</p>
          <p>{t('rulesDraw20')}</p>
          <p>{t('rulesDuplicates')}</p>
        </div>
      </details>

      <div className="card-console__status">
        <div className="card-console__progress-head">
          <span className="eyebrow">{t('albumTitle')}</span>
          <strong>{fillCardCopy(t('albumProgress'), { n: uniqueCount })}</strong>
        </div>
        <div className="card-console__pips" aria-hidden="true">
          {profiles.map((profile) => (
            <span
              key={profile.id}
              className={collectedIds.has(profile.id) ? 'is-collected' : ''}
            />
          ))}
        </div>
        <div className="card-console__meta">
          <span>{fillCardCopy(t('drawCount'), { n: state.drawCount })}</span>
        </div>
      </div>

      <div className="card-console__controls">
        <div className="card-console__wish">
          <label htmlFor="card-wish-select">
            <span>{t('wishLabelOptional')}</span>
          </label>
          <div className="card-console__wish-row">
            <select
              id="card-wish-select"
              value={state.wishId ?? ''}
              onChange={(event) => chooseWish(event.target.value)}
            >
              <option value="">{t('wishNoneOption')}</option>
              {profiles.map((profile) => (
                <option key={profile.id} value={profile.id}>
                  {constellationName(profile, language)}
                </option>
              ))}
            </select>
            {state.wishId ? (
              <button
                type="button"
                className="card-console__wish-clear"
                onClick={() => chooseWish('')}
              >
                {t('clearWish')}
              </button>
            ) : null}
          </div>
        </div>

        <div className="card-console__draw">
          <button
            type="button"
            className="button card-console__draw-button"
            onClick={handleDraw}
            aria-label={t('drawButtonAria')}
          >
            {t('drawCard')}
          </button>
        </div>
      </div>

      {complete ? (
        <div className="card-console__completion">
          <p lang="en">{CARD_COMPLETION_MESSAGE.en}</p>
          <p lang="zh-Hans">{CARD_COMPLETION_MESSAGE['zh-Hans']}</p>
        </div>
      ) : null}

      {lastOutcome && outcomeMessage(lastOutcome, t, namesById) ? (
        <p className="card-console__result" role="status" aria-live="polite">
          {outcomeMessage(lastOutcome, t, namesById)}
        </p>
      ) : null}
    </section>
  );

  return (
    <main id="main" className="page card-collection-page">
      <div className="container">
        <div className="page-topline">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">{t('home')}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{t('breadcrumb')}</span>
          </nav>
        </div>

        <header className="card-collection__header">
          <h1>{t('title')}</h1>
        </header>

        {status === 'loading' ? (
          <div className="card-collection__loading" aria-busy="true">
            <div className="card-collection__loading-card" />
            <p>{t('loading')}</p>
          </div>
        ) : null}

        {status === 'error' ? (
          <div className="data-error" role="alert">
            <p className="data-error__title">{t('loadError')}</p>
            <p>{error}</p>
            <button type="button" className="button button--small" onClick={retry}>
              {t('retry')}
            </button>
          </div>
        ) : null}

        {status === 'success' ? (
          <>
            <CardDeck
              cardIds={state.cardIds}
              profilesById={profilesById}
              selectedCardId={selectedCardId}
              placeholderProfile={profiles[0]}
              highlightCardId={deckCue?.kind === 'duplicate' ? deckCue.cardId : null}
              revealCardId={deckCue?.kind === 'new' ? deckCue.cardId : null}
              onOpen={openViewer}
              onPrevious={() => moveSelection(-1)}
              onNext={() => moveSelection(1)}
            />

            {renderConsole()}

            {state.cardIds.length > 0 || state.wishId ? (
              <div className="card-collection__reset-row">
                <button
                  type="button"
                  className="text-link card-collection__reset"
                  onClick={handleReset}
                >
                  {t('resetCollection')}
                </button>
              </div>
            ) : null}
          </>
        ) : null}
      </div>

      {viewerOpen && selectedProfile && selectedCardId ? (
        <CardViewer
          cardIds={state.cardIds}
          profilesById={profilesById}
          cardId={selectedCardId}
          onClose={closeViewer}
          onSelectCard={(cardId) => setState((current) => ({ ...current, selectedCardId: cardId }))}
        />
      ) : null}

      {reveal ? (
        <CardCompletionReveal
          awardedIds={reveal.awardedIds}
          profilesById={profilesById}
          onClose={() => setReveal(null)}
        />
      ) : null}

      {duplicateNotice > 0 ? (
        <div className="card-toast" role="status" aria-live="polite">
          <p lang="zh-Hans">{CARD_DUPLICATE_NOTICE['zh-Hans']}</p>
          <p lang="en">{CARD_DUPLICATE_NOTICE.en}</p>
        </div>
      ) : null}
    </main>
  );
}
