# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A static web quiz app about Claude Code features, targeting three audience levels (Beginner / Intermediate / Advanced). All 35 questions are True/False with immediate feedback. No backend — data lives entirely in `src/data/questions.ts`. The project language is **Portuguese (Brazil)**.

## Commands

Once the project is scaffolded with Vite, the standard commands are:

```bash
npm install          # install dependencies
npm run dev          # start dev server (localhost:5173)
npm run build        # production build → dist/
npm run preview      # preview production build locally
npm run lint         # ESLint
```

To scaffold from scratch if `package.json` doesn't exist yet:
```bash
npm create vite@latest . -- --template react-ts
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
npm install
```

## Architecture

**Stack:** React 18 + TypeScript, Tailwind CSS, Vite. State managed with React Context + `useReducer` — no external state library.

**Screen flow (controlled by `QuizState.mode`):**
```
welcome → level-select → playing → feedback → playing → ... → result
```

**Key source files:**

| File | Responsibility |
|------|----------------|
| `src/types/quiz.ts` | All TypeScript interfaces (`Question`, `QuizState`, `AnsweredQuestion`, `Difficulty`) |
| `src/data/questions.ts` | The 35 questions as a typed array, split by difficulty |
| `src/hooks/useQuiz.ts` | Central reducer — handles answer submission, scoring, streak, mode transitions |
| `src/hooks/useTimer.ts` | 20-second countdown per question; calls `onExpire` when time runs out |
| `src/utils/scoring.ts` | `calculateScore(timeLeft)` and `getBadge(percentage)` pure functions |
| `src/App.tsx` | Provides `QuizContext`; renders the correct screen based on `mode` |

**Component tree:**
```
App (Context Provider)
├── WelcomeScreen
├── LevelSelector
├── QuestionCard
│   ├── ProgressBar
│   ├── Timer (circular countdown, color shifts green→yellow→red)
│   ├── StreakIndicator (shows at 3+, 5+, 10+ streak)
│   └── FeedbackPanel (shown after answer — explanation text)
└── ResultScreen (badge + score + "Jogar Novamente")
```

## Core Types

```typescript
type Difficulty = 'beginner' | 'intermediate' | 'advanced';

interface Question {
  id: string;
  text: string;
  answer: boolean;        // true = Verdadeiro, false = Falso
  explanation: string;
  difficulty: Difficulty;
  topic: string;          // e.g. "permissions", "mcp", "git"
}

interface QuizState {
  mode: 'welcome' | 'level-select' | 'playing' | 'feedback' | 'result';
  selectedDifficulty: Difficulty | 'complete';
  questions: Question[];
  currentIndex: number;
  score: number;
  streak: number;
  answers: AnsweredQuestion[];
  timeLeft: number;
}
```

## Scoring Rules

- **Base:** 10 points per correct answer
- **Speed bonus:** +5 points if answered in < 8 seconds (`timeLeft > 12`)
- **No penalty** for wrong answers
- **Badges** by percentage of max possible score:
  - 0–40% → 🔰 Explorador
  - 41–70% → ⚡ Praticante
  - 71–89% → 🚀 Especialista
  - 90–100% → 🏆 Mestre Claude Code

## Design System

**Color tokens (dark theme, Anthropic-inspired):**
```
Background:  #0f0f1a
Surface:     #1a1a2e
Primary:     #7c3aed  (violet)
Accent:      #a78bfa  (light violet)
Correct:     #10b981  (green)
Wrong:       #ef4444  (red)
Text:        #f8fafc
Muted:       #94a3b8
```

**Fonts:** Inter for UI text, JetBrains Mono for technical terms/labels.

**Responsiveness:** Mobile-first (320px+). Question cards are full-width on mobile, `max-w-2xl` centered on desktop. True/False buttons stack on mobile, side-by-side on tablet+.

## Question Counts by Level

| Level | Questions |
|-------|-----------|
| Iniciante (Beginner) | 10 |
| Intermediário | 12 |
| Avançado | 13 |
| Modo Completo | 35 (all, progressive order) |

## v1.1 Features (post-MVP, not in scope now)

Review mode, result sharing, light/dark toggle, localStorage leaderboard (top 5), confetti animation on Mestre badge.
