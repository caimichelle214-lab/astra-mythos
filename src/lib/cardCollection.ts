/**
 * Pure collection mechanics for the Zodiac Card Collection.
 *
 * The album contains one representative card per constellation, in the order
 * each constellation was first collected. Duplicate draws still advance the
 * draw counter and both guarantee milestones, but they never add a second card.
 *
 * Rules:
 *  - The Wish Card is optional. Its draw weight is 1.5 versus 1 for every other
 *    constellation. With no Wish Card every constellation has equal weight.
 *  - The fifth draw after a Wish Card is selected awards it if it is still missing.
 *  - The twentieth draw awards every remaining missing constellation.
 *  - Drawing never stops after collection and there is no maximum draw count.
 */

export const CARD_COLLECTION_STORAGE_KEY = 'astra-mythos.zodiac-card-collection.v3';
export const LEGACY_INSTANCE_STORAGE_KEY = 'astra-mythos.zodiac-card-collection.v2';
export const LEGACY_CARD_COLLECTION_STORAGE_KEY = 'astra-mythos.zodiac-card-collection.v1';
export const CARD_WISH_DRAW = 5;
export const CARD_FULL_COLLECTION_DRAW = 20;
export const WISH_CARD_WEIGHT = 1.5;
export const STANDARD_CARD_WEIGHT = 1;

export interface CardCollectionState {
  wishId: string | null;
  drawCount: number;
  /** One representative card per constellation, in first-acquisition order. */
  cardIds: string[];
  /** The unique card currently brought to the front of the deck. */
  selectedCardId: string | null;
  /** Completed draws at the moment the current Wish Card was selected. */
  wishStartedAtDraw: number | null;
  /** True when a selected Wish Card has been acquired (or its guarantee met). */
  wishGuaranteeSatisfied: boolean;
  /** True once all twelve unique constellations are present. */
  fullCollectionGuaranteeSatisfied: boolean;
}

export type CardDrawKind =
  | 'new'
  | 'duplicate'
  | 'wish-guarantee'
  | 'full-collection-guarantee';

export interface CardDrawOutcome {
  next: CardCollectionState;
  drawNumber: number;
  drawnId: string | null;
  awardedIds: string[];
  kind: CardDrawKind;
  uniqueBefore: number;
  uniqueAfter: number;
  completedNow: boolean;
  wishGuaranteeActivated: boolean;
  wishAwardedNaturally: boolean;
  fullGuaranteeActivated: boolean;
}

export interface CardDrawProbability {
  cardId: string;
  weight: number;
  probability: number;
  cumulativeStart: number;
  cumulativeEnd: number;
}

export function emptyCardCollection(): CardCollectionState {
  return {
    wishId: null,
    drawCount: 0,
    cardIds: [],
    selectedCardId: null,
    wishStartedAtDraw: null,
    wishGuaranteeSatisfied: false,
    fullCollectionGuaranteeSatisfied: false,
  };
}

function validIds(allIds: readonly string[]): string[] {
  return [...new Set(allIds)];
}

function uniqueIds(cardIds: readonly string[], valid: Set<string>): string[] {
  const result: string[] = [];
  for (const cardId of cardIds) {
    if (valid.has(cardId) && !result.includes(cardId)) result.push(cardId);
  }
  return result;
}

export function getDistinctCardCount(state: CardCollectionState): number {
  return new Set(state.cardIds).size;
}

export function isCollectionComplete(
  state: CardCollectionState,
  allIds: readonly string[],
): boolean {
  return validIds(allIds).every((id) => state.cardIds.includes(id));
}

/**
 * Exact normalized draw probabilities. Entries are in the supplied card order.
 * Weight 1.5 is given to the Wish Card, and every other card has weight 1.
 */
export function getCardDrawProbabilities(
  allIds: readonly string[],
  wishId: string | null,
): CardDrawProbability[] {
  const ids = validIds(allIds);
  const activeWish = wishId !== null && ids.includes(wishId) ? wishId : null;
  const weights = ids.map((cardId) => ({
    cardId,
    weight: activeWish === cardId ? WISH_CARD_WEIGHT : STANDARD_CARD_WEIGHT,
  }));
  const totalWeight = weights.reduce((sum, entry) => sum + entry.weight, 0);
  let cumulative = 0;
  return weights.map((entry) => {
    const start = cumulative;
    const probability = entry.weight / totalWeight;
    cumulative += probability;
    return {
      cardId: entry.cardId,
      weight: entry.weight,
      probability,
      cumulativeStart: start,
      cumulativeEnd: cumulative,
    };
  });
}

function weightedCard(
  allIds: readonly string[],
  wishId: string | null,
  random: () => number,
): string {
  const probabilities = getCardDrawProbabilities(allIds, wishId);
  const rawRoll = random();
  const roll = Math.min(Math.max(Number.isFinite(rawRoll) ? rawRoll : 0, 0), 0.9999999999999999);
  const choice = probabilities.find((entry) => roll < entry.cumulativeEnd) ?? probabilities[probabilities.length - 1];
  return choice.cardId;
}

/**
 * Normalize current or earlier local storage into the unique-card model.
 *
 * v2 stored one object per draw (including duplicates). Migration keeps the
 * first representative of each constellation, preserving the first-acquisition
 * order, the total draw count, the wish selection, the guarantee flags, and the
 * selected card. v1 stored unique cards already.
 */
export function normalizeCardCollection(
  input: unknown,
  allIds: readonly string[],
): CardCollectionState {
  const valid = new Set(validIds(allIds));
  const base = emptyCardCollection();
  if (!input || typeof input !== 'object') return base;

  const raw = input as Record<string, unknown>;
  let drawCount = Number.isFinite(Number(raw.drawCount))
    ? Math.max(0, Math.floor(Number(raw.drawCount)))
    : 0;
  let cardIds: string[] = [];
  let selectedCardId: string | null = null;

  if (Array.isArray(raw.instances)) {
    // v2: an ordered list of draw instances, possibly with duplicates.
    for (const value of raw.instances) {
      if (!value || typeof value !== 'object') continue;
      const item = value as Record<string, unknown>;
      if (typeof item.cardId !== 'string' || !valid.has(item.cardId)) continue;
      if (!cardIds.includes(item.cardId)) cardIds.push(item.cardId);
    }
    if (typeof raw.selectedInstanceId === 'string') {
      const selected = raw.instances.find(
        (value) =>
          value &&
          typeof value === 'object' &&
          (value as Record<string, unknown>).id === raw.selectedInstanceId,
      ) as Record<string, unknown> | undefined;
      if (selected && typeof selected.cardId === 'string' && valid.has(selected.cardId)) {
        selectedCardId = selected.cardId;
      }
    }
  } else if (Array.isArray(raw.cardIds)) {
    cardIds = uniqueIds(
      raw.cardIds.filter((value): value is string => typeof value === 'string'),
      valid,
    );
  }

  const wishId =
    typeof raw.wishId === 'string' && valid.has(raw.wishId)
      ? raw.wishId
      : typeof raw.targetId === 'string' && valid.has(raw.targetId)
        ? raw.targetId
        : null;

  if (!selectedCardId) {
    const rawSelected =
      typeof raw.selectedCardId === 'string'
        ? raw.selectedCardId
        : typeof raw.selectedId === 'string'
          ? raw.selectedId
          : null;
    if (rawSelected && cardIds.includes(rawSelected)) selectedCardId = rawSelected;
  }

  // The Wish Card guarantee counts five draws from the moment the Wish Card
  // was selected. Older saves started that counter with the session, so a
  // missing old Wish Card is repaired only when the old fifth-draw milestone
  // had already passed. New saves carry their own start position.
  const storedWishStart = raw.wishStartedAtDraw;
  const hasStoredWishStart =
    storedWishStart !== null &&
    storedWishStart !== undefined &&
    storedWishStart !== '' &&
    Number.isFinite(Number(storedWishStart));
  let wishStartedAtDraw: number | null = null;
  if (wishId) {
    if (hasStoredWishStart) {
      wishStartedAtDraw = Math.max(0, Math.min(drawCount, Math.floor(Number(storedWishStart))));
    } else {
      wishStartedAtDraw = 0;
      if (!cardIds.includes(wishId) && drawCount >= CARD_WISH_DRAW) {
        cardIds.push(wishId);
        selectedCardId = wishId;
      }
    }
  }
  if (drawCount >= CARD_FULL_COLLECTION_DRAW) {
    const missing = validIds(allIds).filter((id) => !cardIds.includes(id));
    if (missing.length > 0) {
      cardIds.push(...missing);
      selectedCardId = missing[missing.length - 1];
    }
  } else if (!selectedCardId) {
    selectedCardId = cardIds[cardIds.length - 1] ?? null;
  }

  // If the selected card disappeared in a save, fall back to the newest card.
  if (selectedCardId && !cardIds.includes(selectedCardId)) {
    selectedCardId = cardIds[cardIds.length - 1] ?? null;
  }

  return {
    wishId,
    drawCount,
    cardIds,
    selectedCardId,
    wishStartedAtDraw,
    wishGuaranteeSatisfied: Boolean(wishId && cardIds.includes(wishId)),
    fullCollectionGuaranteeSatisfied: cardIds.length === valid.size,
  };
}

export function readCardCollection(allIds: readonly string[]): CardCollectionState {
  try {
    const current = window.localStorage.getItem(CARD_COLLECTION_STORAGE_KEY);
    if (current) return normalizeCardCollection(JSON.parse(current), allIds);
    const legacyInstances = window.localStorage.getItem(LEGACY_INSTANCE_STORAGE_KEY);
    if (legacyInstances) return normalizeCardCollection(JSON.parse(legacyInstances), allIds);
    const legacy = window.localStorage.getItem(LEGACY_CARD_COLLECTION_STORAGE_KEY);
    if (legacy) return normalizeCardCollection(JSON.parse(legacy), allIds);
    return emptyCardCollection();
  } catch {
    return emptyCardCollection();
  }
}

export function writeCardCollection(state: CardCollectionState): void {
  try {
    window.localStorage.setItem(CARD_COLLECTION_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // The collection remains usable for this session even if persistence is
    // blocked by the browser.
  }
}

export function clearStoredCardCollection(): void {
  try {
    window.localStorage.removeItem(CARD_COLLECTION_STORAGE_KEY);
    window.localStorage.removeItem(LEGACY_INSTANCE_STORAGE_KEY);
    window.localStorage.removeItem(LEGACY_CARD_COLLECTION_STORAGE_KEY);
  } catch {
    // Nothing further is required if storage is unavailable.
  }
}

export function selectCardWish(
  state: CardCollectionState,
  targetId: string,
  allIds: readonly string[],
): CardCollectionState {
  if (!validIds(allIds).includes(targetId)) return state;
  return {
    ...state,
    wishId: targetId,
    // Changing the target always starts a fresh five-draw guarantee period.
    // The overall draw count is never reset.
    wishStartedAtDraw: state.drawCount,
    wishGuaranteeSatisfied: state.cardIds.includes(targetId),
  };
}

export function clearCardWish(state: CardCollectionState): CardCollectionState {
  return {
    ...state,
    wishId: null,
    wishStartedAtDraw: null,
    wishGuaranteeSatisfied: false,
  };
}

/**
 * Draw one card. This always returns an outcome: there is no maximum draw
 * count. A duplicate updates the draw count and selection but never adds a
 * second unique card.
 */
export function drawCard(
  state: CardCollectionState,
  allIds: readonly string[],
  random: () => number = Math.random,
): CardDrawOutcome {
  const ids = validIds(allIds);
  const drawNumber = state.drawCount + 1;
  const cardIds = uniqueIds(state.cardIds, new Set(ids));
  const uniqueBefore = cardIds.length;
  const missing = ids.filter((id) => !cardIds.includes(id));

  if (drawNumber >= CARD_FULL_COLLECTION_DRAW && missing.length > 0) {
    const nextCardIds = [...cardIds, ...missing];
    const next: CardCollectionState = {
      ...state,
      drawCount: drawNumber,
      cardIds: nextCardIds,
      selectedCardId: missing[missing.length - 1] ?? state.selectedCardId,
      wishGuaranteeSatisfied: Boolean(
        state.wishId && nextCardIds.includes(state.wishId),
      ),
      fullCollectionGuaranteeSatisfied: nextCardIds.length === ids.length,
    };
    return {
      next,
      drawNumber,
      drawnId: null,
      awardedIds: missing,
      kind: 'full-collection-guarantee',
      uniqueBefore,
      uniqueAfter: nextCardIds.length,
      completedNow: true,
      wishGuaranteeActivated: false,
      wishAwardedNaturally: false,
      fullGuaranteeActivated: true,
    };
  }

  const wishMissing = Boolean(
    state.wishId &&
    !state.wishGuaranteeSatisfied &&
    !cardIds.includes(state.wishId) &&
    state.wishStartedAtDraw !== null,
  );
  if (
    wishMissing &&
    state.wishId &&
    state.wishStartedAtDraw !== null &&
    drawNumber >= state.wishStartedAtDraw + CARD_WISH_DRAW
  ) {
    const nextCardIds = [...cardIds, state.wishId];
    const next: CardCollectionState = {
      ...state,
      drawCount: drawNumber,
      cardIds: nextCardIds,
      selectedCardId: state.wishId,
      wishGuaranteeSatisfied: true,
      fullCollectionGuaranteeSatisfied: nextCardIds.length === ids.length,
    };
    return {
      next,
      drawNumber,
      drawnId: state.wishId,
      awardedIds: [state.wishId],
      kind: 'wish-guarantee',
      uniqueBefore,
      uniqueAfter: nextCardIds.length,
      completedNow: uniqueBefore < ids.length && nextCardIds.length === ids.length,
      wishGuaranteeActivated: true,
      wishAwardedNaturally: false,
      fullGuaranteeActivated: false,
    };
  }

  const drawnId = weightedCard(ids, state.wishId, random);
  const isNew = !cardIds.includes(drawnId);
  const nextCardIds = isNew ? [...cardIds, drawnId] : cardIds;
  const next: CardCollectionState = {
    ...state,
    drawCount: drawNumber,
    cardIds: nextCardIds,
    selectedCardId: drawnId,
    wishGuaranteeSatisfied: Boolean(state.wishId && nextCardIds.includes(state.wishId)),
    fullCollectionGuaranteeSatisfied: nextCardIds.length === ids.length,
  };
  return {
    next,
    drawNumber,
    drawnId,
    awardedIds: isNew ? [drawnId] : [],
    kind: isNew ? 'new' : 'duplicate',
    uniqueBefore,
    uniqueAfter: nextCardIds.length,
    completedNow: uniqueBefore < ids.length && nextCardIds.length === ids.length,
    wishGuaranteeActivated: false,
    wishAwardedNaturally: Boolean(
      state.wishId === drawnId && !state.wishGuaranteeSatisfied,
    ),
    fullGuaranteeActivated: false,
  };
}
