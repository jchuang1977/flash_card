import { useState, useEffect } from 'react';
import { Flashcard } from './components/Flashcard';
import { loadSampleCards } from './utils/loadCards';
import { saveStateToStorage, loadStateFromStorage, mergeCardsWithSamples } from './utils/storage';
import type { Flashcard as FlashcardType } from './types';
import './App.css';

function App() {
  const [cards, setCards] = useState<FlashcardType[]>([]);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);

  // Load cards on startup: merge saved state with sample cards
  useEffect(() => {
    const sampleCards = loadSampleCards();
    const savedState = loadStateFromStorage();
    
    if (savedState && savedState.cards.length > 0) {
      // Merge saved progress with sample cards
      const mergedCards = mergeCardsWithSamples(savedState.cards, sampleCards);
      setCards(mergedCards);
    } else {
      // First time: use sample cards
      setCards(sampleCards);
    }
  }, []);

  // Save to localStorage whenever cards change
  useEffect(() => {
    if (cards.length > 0) {
      saveStateToStorage({ cards });
    }
  }, [cards]);

  function handleAnswer(isCorrect: boolean) {
    if (cards.length === 0) return;

    const updatedCards = [...cards];
    const currentCard = updatedCards[currentCardIndex];
    
    // Track attempts and correct/incorrect counts
    currentCard.attempts += 1;
    if (isCorrect) {
      currentCard.correct += 1;
    } else {
      currentCard.incorrect += 1;
    }

    setCards(updatedCards);
    
    // Move to next card (loop back to start if at end)
    setCurrentCardIndex((prev) => (prev + 1) % cards.length);
  }

  if (cards.length === 0) {
    return (
      <div className="app">
        <div className="loading">Loading flashcards...</div>
      </div>
    );
  }

  const currentCard = cards[currentCardIndex];

  return (
    <div className="app">
      <header className="app-header">
        <h1>Japanese Flashcards</h1>
        <p className="card-counter">
          Card {currentCardIndex + 1} of {cards.length}
        </p>
      </header>
      <main className="app-main">
        <Flashcard card={currentCard} onAnswer={handleAnswer} />
      </main>
    </div>
  );
}

export default App;

