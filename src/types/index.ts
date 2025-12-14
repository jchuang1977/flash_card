export interface Flashcard {
  id: string;
  japanese: string;
  chinese: string;
  attempts: number;
  correct: number;
  incorrect: number;
}

export interface AppState {
  cards: Flashcard[];
  lastStudiedAt?: string;
}

