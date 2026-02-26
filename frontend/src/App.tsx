import React from 'react';
import { Heart } from 'lucide-react';
import { QuizStartScreen } from './components/QuizStartScreen';
import { QuizQuestion } from './components/QuizQuestion';
import { QuizResults } from './components/QuizResults';
import { useAllQuestions } from './hooks/useQueries';
import { useQuizSession } from './hooks/useQuizSession';
import { type QuizConfig } from './hooks/useQuizSession';

function App() {
  const { data: allQuestions = [], isLoading, isError } = useAllQuestions();
  const {
    phase,
    questions,
    currentIndex,
    currentQuestion,
    userAnswers,
    selectedAnswer,
    showFeedback,
    startQuiz,
    selectAnswer,
    nextQuestion,
    retakeQuiz,
  } = useQuizSession();

  const handleStart = (config: QuizConfig) => {
    startQuiz(allQuestions, config);
  };

  const appId = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'ai-quiz-generator'
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-neon-cyan/20 border border-neon-cyan/40 flex items-center justify-center">
              <span className="text-neon-cyan text-xs font-bold font-mono-code">AI</span>
            </div>
            <span className="font-semibold text-sm font-mono-code text-foreground">
              Quiz<span className="text-neon-cyan">Gen</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono-code text-muted-foreground hidden sm:block">
              Basic AI Concepts
            </span>
            <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse-neon" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {phase === 'start' && (
          <QuizStartScreen
            questions={allQuestions}
            isLoading={isLoading}
            isError={isError}
            onStart={handleStart}
          />
        )}

        {phase === 'quiz' && currentQuestion && (
          <div className="max-w-2xl mx-auto px-4 py-8">
            <QuizQuestion
              question={currentQuestion}
              questionNumber={currentIndex + 1}
              totalQuestions={questions.length}
              selectedAnswer={selectedAnswer}
              showFeedback={showFeedback}
              onSelectAnswer={selectAnswer}
              onNext={nextQuestion}
            />
          </div>
        )}

        {phase === 'results' && (
          <div className="max-w-2xl mx-auto px-4 py-8">
            <QuizResults
              questions={questions}
              userAnswers={userAnswers}
              onRetake={retakeQuiz}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-auto">
        <div className="max-w-2xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <span className="font-mono-code">
            © {new Date().getFullYear()} AI Quiz Generator
          </span>
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-neon-cyan transition-colors duration-200 font-mono-code"
          >
            Built with <Heart className="w-3 h-3 text-neon-cyan fill-neon-cyan" /> using caffeine.ai
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
