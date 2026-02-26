# Specification

## Summary
**Goal:** Build an AI Quiz Generator for tech students on basic AI topics, with a Motoko backend storing a curated question bank and a futuristic-themed frontend quiz experience.

**Planned changes:**
- Create a Motoko backend actor with at least 30 pre-loaded multiple-choice questions covering AI topics (machine learning, neural networks, supervised/unsupervised learning, NLP, computer vision, AI history, ethics), each with a unique ID, question text, four answer options (A–D), correct answer, difficulty level (easy/medium/hard), and a brief explanation.
- Expose backend queries to fetch a randomized set of N questions filtered by difficulty, and an update function to submit answers and return a score.
- Build a start screen with difficulty filter (All/Easy/Medium/Hard) and question count selector (5, 10, 15).
- Build a one-question-at-a-time quiz view with four labeled answer buttons, a progress indicator (e.g., "Question 3 of 10"), and a disabled Next button until an answer is selected.
- Show inline answer feedback after each selection: correct answer turns green, incorrect selection turns red with the correct answer highlighted green, and a one-sentence explanation appears below.
- Build a results summary screen showing score (X/N and percentage), a pass/fail badge (≥60% = pass), a per-question breakdown with color-coded correct/incorrect answers, and a "Retake Quiz" button.
- Apply a futuristic dark-themed UI with neon cyan accents, monospace/modern sans-serif typography, subtle circuit-board/grid background pattern, smooth question transition animations, and card-based layouts, responsive for desktop and mobile.

**User-visible outcome:** Students can launch the app, select a difficulty and question count, answer AI-topic quiz questions one at a time with instant feedback, and view a detailed results summary with the option to retake the quiz.
