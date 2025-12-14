import type { Flashcard } from '../types';
import sampleCards from '../data/sampleCards.json';

export function loadSampleCards(): Flashcard[] {
  return sampleCards as Flashcard[];
}

