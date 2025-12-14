import type { AppState, Flashcard } from '../types';

const STORAGE_KEY = 'japanese-flashcards-state';

/**
 * Save app state to localStorage
 */
export function saveStateToStorage(state: AppState): void {
  try {
    const stateWithTimestamp = {
      ...state,
      lastStudiedAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateWithTimestamp));
  } catch (error) {
    console.error('Failed to save state to localStorage:', error);
  }
}

/**
 * Load app state from localStorage
 */
export function loadStateFromStorage(): AppState | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    
    const parsed = JSON.parse(stored) as AppState;
    return parsed;
  } catch (error) {
    console.error('Failed to load state from localStorage:', error);
    return null;
  }
}

/**
 * Merge saved cards with sample cards
 * Preserves progress from saved cards, adds any new sample cards
 */
export function mergeCardsWithSamples(
  savedCards: Flashcard[],
  sampleCards: Flashcard[]
): Flashcard[] {
  const savedMap = new Map(savedCards.map(card => [card.id, card]));
  const merged: Flashcard[] = [];

  // Add all sample cards, using saved data if available
  for (const sampleCard of sampleCards) {
    const savedCard = savedMap.get(sampleCard.id);
    if (savedCard) {
      // Use saved card with progress, but preserve sample card's text
      merged.push({
        ...savedCard,
        japanese: sampleCard.japanese,
        chinese: sampleCard.chinese,
      });
    } else {
      // New card from samples
      merged.push(sampleCard);
    }
  }

  return merged;
}

