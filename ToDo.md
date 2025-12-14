```markdown
# Japanese Flashcards App — Implementation TODO List

This TODO list breaks the project into **phases from easiest to hardest**, enabling incremental, testable development.  
Each task includes **clear acceptance criteria** so you know exactly when it is complete.

---

## Phase 0 — Project Setup (Foundation)

### ✅ Initialize Project
**Tasks**
- Create Vite + React + TypeScript project
- Verify development server runs

**Acceptance Criteria**
- App runs locally via `npm run dev`
- No TypeScript errors on startup
- Project builds successfully

---

### ✅ Define Core Types
**Tasks**
- Create `Flashcard` and `AppState` TypeScript interfaces
- Export types for reuse

**Acceptance Criteria**
- Types are used across components
- No `any` types used for flashcard data

---

### ✅ Add Sample Vocabulary Data
**Tasks**
- Create static JSON file with sample Japanese–Chinese cards
- Load data into app on startup

**Acceptance Criteria**
- At least 10 cards appear in the app
- Data loads without manual user input

---

## Phase 1 — Basic Flashcards (Easy)

### ✅ Display a Single Flashcard
**Tasks**
- Render Japanese text on screen
- Center card on page

**Acceptance Criteria**
- Japanese word is clearly visible
- Card renders consistently across reloads

---

### ✅ Implement Card Flip
**Tasks**
- Click/tap toggles card face
- Front: Japanese
- Back: Chinese

**Acceptance Criteria**
- Clicking card flips between languages
- No page reload required
- Flip state resets when moving to next card

---

### ✅ Add Right / Wrong Buttons
**Tasks**
- Show buttons only after card is flipped
- Handle button click events

**Acceptance Criteria**
- Buttons are hidden until card is flipped
- Clicking a button triggers an event
- UI responds immediately

---

## Phase 2 — Learning State Tracking (Medium)

### ⬜ Track Attempts Per Card
**Tasks**
- Increment attempt count on answer
- Track correct vs incorrect counts

**Acceptance Criteria**
- Attempts increase after every answer
- Correct and incorrect counts update accurately

---

### ⬜ Persist Progress to Local Storage
**Tasks**
- Save flashcard state to `localStorage`
- Load saved state on app startup

**Acceptance Criteria**
- Progress remains after page refresh
- No data loss between sessions

---

### ⬜ Cycle Through Cards
**Tasks**
- Move to next card after answering
- Loop or stop when deck ends

**Acceptance Criteria**
- Cards advance automatically
- No repeated card unless intended
- App does not crash at end of deck

---

## Phase 3 — Redo Unknown Cards (Medium-Hard)

### ⬜ Identify Unknown Cards
**Tasks**
- Define rule for “unknown” cards
- Filter cards accordingly

**Acceptance Criteria**
- Cards with incorrect answers are flagged
- Rule is consistent and predictable

---

### ⬜ Redo Mode UI
**Tasks**
- Add button to enter redo mode
- Show only unknown cards

**Acceptance Criteria**
- Redo mode shows fewer cards than full deck
- Known cards are excluded
- Mode can be exited cleanly

---

## Phase 4 — Quiz Mode (Hard)

### ⬜ Quiz Mode Navigation
**Tasks**
- Add Quiz Mode entry point
- Separate quiz from flashcard flow

**Acceptance Criteria**
- Quiz mode accessible from main navigation
- Flashcard state is not affected by navigation

---

### ⬜ Multiple Choice Quiz
**Tasks**
- Show Japanese word
- Generate 4 Chinese options
- Validate selection

**Acceptance Criteria**
- Exactly one correct answer per question
- Feedback shown after selection
- Results recorded in stats

---

### ⬜ Fill-in-the-Blank Quiz
**Tasks**
- Accept text input
- Validate answer (basic matching)

**Acceptance Criteria**
- Input field accepts Chinese text
- Correctness is evaluated
- Feedback shown clearly

---

## Phase 5 — Statistics (Hard)

### ⬜ Aggregate Learning Statistics
**Tasks**
- Compute totals from card data
- Calculate accuracy percentage

**Acceptance Criteria**
- Numbers match actual card data
- No negative or impossible values

---

### ⬜ Statistics Page UI
**Tasks**
- Display totals and percentages
- Simple, readable layout

**Acceptance Criteria**
- Stats update in real time
- Page loads without delay
- Layout works on mobile and desktop

---

## Phase 6 — Polish & Stability (Optional)

### ⬜ Improve Accessibility
**Tasks**
- Keyboard navigation
- ARIA labels where appropriate

**Acceptance Criteria**
- App usable without mouse
- Buttons and cards are focusable

---

### ⬜ Code Cleanup & Refactor
**Tasks**
- Extract reusable components
- Remove unused code

**Acceptance Criteria**
- No console warnings
- Clear folder structure
- Components have single responsibility

---

## Completion Definition

The project is considered **feature-complete** when:
- Flashcards, redo mode, quiz mode, and statistics all function correctly
- Learning progress persists
- No critical bugs remain