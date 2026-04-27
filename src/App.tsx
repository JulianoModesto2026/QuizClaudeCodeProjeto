import { useContext } from 'react';
import { QuizContext, useQuiz } from './hooks/useQuiz';
import { WelcomeScreen } from './components/WelcomeScreen';
import { LevelSelector } from './components/LevelSelector';
import { QuestionCard } from './components/QuestionCard';
import { ResultScreen } from './components/ResultScreen';

function AppContent() {
  const { state } = useContext(QuizContext);

  switch (state.mode) {
    case 'welcome':
      return <WelcomeScreen />;
    case 'level-select':
      return <LevelSelector />;
    case 'playing':
    case 'feedback':
      return (
        <main
          role="main"
          className="flex items-center justify-center min-h-screen py-6"
        >
          {/* key forces remount on question change, triggering slide-in animation */}
          <QuestionCard key={state.currentIndex} />
        </main>
      );
    case 'result':
      return <ResultScreen />;
  }
}

export function App() {
  const quiz = useQuiz();

  return (
    <QuizContext.Provider value={quiz}>
      <div className="min-h-screen bg-quiz-bg text-quiz-text font-sans">
        <AppContent />
      </div>
    </QuizContext.Provider>
  );
}
