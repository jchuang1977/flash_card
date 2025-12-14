# Japanese Flashcards Learning Web App

**Software Specification**

## 1. Overview

This project is a web-based flashcards application designed to help users learn **Japanese vocabulary with Chinese translations**. The app focuses on active recall, repetition of weak items, and lightweight progress tracking.

The application will be built using **TypeScript**, **React**, and **Vite**, targeting modern desktop and mobile browsers.

---

## 2. Goals & Objectives

* Enable efficient memorization of Japanese vocabulary
* Reinforce learning by repeating incorrectly answered cards
* Provide quiz-based self-testing
* Track learning progress with simple statistics
* Keep the system simple, fast, and usable without account registration

---

## 3. Target Platform

* Web application (responsive)
* Modern browsers (Chrome, Firefox, Safari, Edge)
* No authentication required (single-user, local data)

---

## 4. Assumptions & Constraints

* Single-user experience
* All data is stored locally (e.g. `localStorage`)
* Vocabulary data is loaded from static JSON initially
* Backend integration is out of scope (but architecture allows extension)

---

## 5. Core Features

### 5.1 Flashcards Mode

#### Description

Users study Japanese vocabulary via interactive flashcards.

#### Behavior

* Each card initially displays:

  * Japanese word (kanji and/or kana)
* Clicking or tapping the card flips it
* The back side displays:

  * Chinese meaning

#### Actions After Flip

Below each flipped card:

* **❌ “Wrong” button**
* **⭕ “Right” button**

User input is recorded immediately.

---

### 5.2 Learning State Tracking

* Each card tracks:

  * Total attempts
  * Correct count
  * Incorrect count
* A card is considered **“unknown”** if it has more incorrect than correct answers
* Learning state is persisted in local storage

---

### 5.3 Redo Unknown Cards

#### Description

Users can choose to review only cards they are weak on.

#### Behavior

* A filter mode displays only:

  * Cards marked incorrect at least once
* Completed cards can re-enter the main deck once answered correctly multiple times

---

### 5.4 Quiz / Test Mode

#### Description

A structured testing mode to evaluate recall.

#### Quiz Types

1. **Multiple Choice**

   * Japanese word shown
   * 4 Chinese meanings provided
   * 1 correct, 3 distractors

2. **Fill-in-the-Blank**

   * Japanese word shown
   * User types the Chinese meaning

#### Rules

* Immediate feedback after submission
* Results affect card statistics
* Optional score summary at end

---

### 5.5 Statistics Page

#### Metrics Tracked

* Total cards studied
* Total attempts
* Correct answers
* Incorrect answers
* Overall accuracy percentage

#### Display

* Numerical summaries
* Simple progress indicators (bars or percentages)

---

## 6. Functional Requirements

### Flashcards

* Flip card on click/tap
* Record right/wrong responses
* Persist learning state

### Quiz

* Randomized question selection
* Prevent duplicate questions in one session
* Record quiz results

### Statistics

* Aggregate card-level data
* Display up-to-date stats on page load

---

## 7. Non-Functional Requirements

* Fast load time (<1s on local assets)
* Fully client-side
* Type-safe codebase (TypeScript strict mode)
* Responsive layout (mobile-first)
* Accessible interactions (keyboard + touch)

---

## 8. Data Model (Initial)

```ts
interface Flashcard {
  id: string;
  japanese: string;
  chinese: string;
  attempts: number;
  correct: number;
  incorrect: number;
}
```

```ts
interface AppState {
  cards: Flashcard[];
  lastStudiedAt?: string;
}
```

---

## 9. UI / UX Structure

### Pages / Views

* **Home / Study Mode**
* **Redo Unknown Cards**
* **Quiz Mode**
* **Statistics**

### Navigation

* Top navigation bar or bottom tab bar
* Clear icons and labels

---

## 10. Technical Architecture

### Frontend Stack

* Vite
* React
* TypeScript

### State Management

* React Context or lightweight state library
* Persistent storage via `localStorage`

### Project Structure (Suggested)

```
src/
 ├─ components/
 ├─ pages/
 ├─ hooks/
 ├─ data/
 ├─ types/
 ├─ utils/
 └─ App.tsx
```

---

## 11. Future Enhancements (Out of Scope)

* Audio pronunciation
* Spaced repetition algorithm (SRS)
* User accounts & cloud sync
* Example sentences
* Difficulty levels
* Dark mode

---

## 12. Success Criteria

* User can study, test, and review vocabulary without friction
* Incorrect cards are easily revisited
* Progress is clearly visible
* App remains simple and fast