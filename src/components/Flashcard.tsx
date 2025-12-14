import { useState, useEffect } from 'react';
import type { Flashcard as FlashcardType } from '../types';
import './Flashcard.css';

interface FlashcardProps {
  card: FlashcardType;
  onAnswer: (isCorrect: boolean) => void;
}

export function Flashcard({ card, onAnswer }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  // Reset flip state when card changes
  useEffect(() => {
    setIsFlipped(false);
  }, [card.id]);

  function handleCardClick() {
    setIsFlipped(!isFlipped);
  }

  function handleAnswer(isCorrect: boolean) {
    onAnswer(isCorrect);
    setIsFlipped(false);
  }

  return (
    <div className="flashcard-container">
      <div 
        className={`flashcard ${isFlipped ? 'flipped' : ''}`}
        onClick={handleCardClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleCardClick();
          }
        }}
        aria-label={isFlipped ? 'Flashcard showing Chinese translation' : 'Flashcard showing Japanese word'}
      >
        <div className="flashcard-face flashcard-front">
          <p className="flashcard-text">{card.japanese}</p>
        </div>
        <div className="flashcard-face flashcard-back">
          <p className="flashcard-text">{card.chinese}</p>
        </div>
      </div>
      
      {isFlipped && (
        <div className="flashcard-actions">
          <button
            className="answer-button answer-button-wrong"
            onClick={() => handleAnswer(false)}
            aria-label="Mark as wrong"
          >
            ❌ Wrong
          </button>
          <button
            className="answer-button answer-button-right"
            onClick={() => handleAnswer(true)}
            aria-label="Mark as right"
          >
            ⭕ Right
          </button>
        </div>
      )}
    </div>
  );
}

