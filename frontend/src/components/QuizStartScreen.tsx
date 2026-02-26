import React, { useState } from 'react';
import { Brain, Zap, Target, ChevronRight, Loader2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { QuizCard } from './QuizCard';
import { type QuizConfig, type DifficultyFilter } from '../hooks/useQuizSession';
import { Difficulty, type Question } from '../backend';

interface QuizStartScreenProps {
  questions: Question[];
  isLoading: boolean;
  isError: boolean;
  onStart: (config: QuizConfig) => void;
}

const DIFFICULTY_OPTIONS: { value: DifficultyFilter; label: string; color: string; desc: string }[] = [
  { value: 'all', label: 'All Levels', color: 'border-neon-cyan text-neon-cyan', desc: 'Mix of all difficulties' },
  { value: Difficulty.easy, label: 'Easy', color: 'border-neon-green text-neon-green', desc: 'Foundational concepts' },
  { value: Difficulty.medium, label: 'Medium', color: 'border-[oklch(0.75_0.18_50)] text-[oklch(0.75_0.18_50)]', desc: 'Intermediate topics' },
  { value: Difficulty.hard, label: 'Hard', color: 'border-[oklch(0.65_0.22_25)] text-[oklch(0.65_0.22_25)]', desc: 'Advanced concepts' },
];

const COUNT_OPTIONS = [5, 10, 15];

const TOPICS = [
  'Machine Learning', 'Neural Networks', 'NLP', 'Computer Vision',
  'Deep Learning', 'AI Ethics', 'Algorithms', 'Data Science',
];

export function QuizStartScreen({ questions, isLoading, isError, onStart }: QuizStartScreenProps) {
  const [difficulty, setDifficulty] = useState<DifficultyFilter>('all');
  const [questionCount, setQuestionCount] = useState(10);

  const availableCount = difficulty === 'all'
    ? questions.length
    : questions.filter(q => q.difficulty === difficulty).length;

  const actualCount = Math.min(questionCount, availableCount);

  const handleStart = () => {
    if (availableCount === 0) return;
    onStart({ difficulty, questionCount });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Banner */}
      <div className="relative overflow-hidden">
        <img
          src="/assets/generated/quiz-hero-banner.dim_1200x300.png"
          alt="AI Quiz Generator Banner"
          className="w-full h-48 md:h-64 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-4">
            <div className="flex items-center justify-center gap-3 mb-3">
              <img
                src="/assets/generated/ai-quiz-logo.dim_256x256.png"
                alt="AI Quiz Logo"
                className="w-12 h-12 md:w-16 md:h-16 object-contain drop-shadow-lg"
              />
              <h1 className="text-3xl md:text-5xl font-bold font-mono neon-text-cyan tracking-tight">
                AI<span className="text-foreground">Quiz</span>
              </h1>
            </div>
            <p className="text-muted-foreground text-sm md:text-base font-mono-code">
              Test your knowledge of Artificial Intelligence
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-8 space-y-6">
        {/* Topics Badge Row */}
        <div className="flex flex-wrap gap-2 justify-center">
          {TOPICS.map(topic => (
            <span
              key={topic}
              className="px-3 py-1 rounded-full text-xs font-mono-code border border-border text-muted-foreground bg-muted/30"
            >
              {topic}
            </span>
          ))}
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: Brain, label: 'Questions', value: isLoading ? '...' : questions.length.toString() },
            { icon: Target, label: 'Topics', value: '8+' },
            { icon: Zap, label: 'Instant', value: 'Feedback' },
          ].map(({ icon: Icon, label, value }) => (
            <QuizCard key={label} className="text-center py-4 px-2">
              <Icon className="w-5 h-5 mx-auto mb-1 text-neon-cyan" />
              <div className="text-lg font-bold neon-text-cyan font-mono-code">{value}</div>
              <div className="text-xs text-muted-foreground">{label}</div>
            </QuizCard>
          ))}
        </div>

        {/* Configuration Card */}
        <QuizCard glowColor="cyan">
          <h2 className="text-lg font-semibold mb-5 flex items-center gap-2">
            <span className="w-1.5 h-5 rounded-full bg-neon-cyan inline-block" />
            Configure Your Quiz
          </h2>

          {/* Difficulty Selection */}
          <div className="mb-6">
            <label className="text-sm font-mono-code text-muted-foreground mb-3 block uppercase tracking-widest">
              Difficulty Level
            </label>
            <div className="grid grid-cols-2 gap-2">
              {DIFFICULTY_OPTIONS.map(opt => (
                <button
                  key={opt.value}
                  onClick={() => setDifficulty(opt.value)}
                  className={`p-3 rounded-lg border-2 text-left transition-all duration-200 ${
                    difficulty === opt.value
                      ? `${opt.color} bg-muted/30`
                      : 'border-border text-muted-foreground hover:border-border/80 hover:bg-muted/20'
                  }`}
                >
                  <div className="font-semibold text-sm">{opt.label}</div>
                  <div className="text-xs opacity-70 mt-0.5">{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Question Count Selection */}
          <div className="mb-6">
            <label className="text-sm font-mono-code text-muted-foreground mb-3 block uppercase tracking-widest">
              Number of Questions
            </label>
            <div className="flex gap-3">
              {COUNT_OPTIONS.map(count => (
                <button
                  key={count}
                  onClick={() => setQuestionCount(count)}
                  className={`flex-1 py-3 rounded-lg border-2 font-bold font-mono-code text-lg transition-all duration-200 ${
                    questionCount === count
                      ? 'border-neon-cyan text-neon-cyan bg-muted/30 neon-glow-cyan'
                      : 'border-border text-muted-foreground hover:border-border/80 hover:bg-muted/20'
                  }`}
                >
                  {count}
                </button>
              ))}
            </div>
          </div>

          {/* Availability Info */}
          {!isLoading && !isError && (
            <div className="mb-5 p-3 rounded-lg bg-muted/20 border border-border text-sm text-muted-foreground font-mono-code">
              {availableCount === 0 ? (
                <span className="text-destructive">No questions available for this difficulty.</span>
              ) : (
                <span>
                  <span className="text-neon-cyan font-semibold">{actualCount}</span> questions will be selected
                  from <span className="text-foreground">{availableCount}</span> available
                </span>
              )}
            </div>
          )}

          {/* Error State */}
          {isError && (
            <div className="mb-5 p-3 rounded-lg bg-destructive/10 border border-destructive/40 flex items-center gap-2 text-sm text-destructive">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              Failed to load questions. Please refresh and try again.
            </div>
          )}

          {/* Start Button */}
          <Button
            onClick={handleStart}
            disabled={isLoading || isError || availableCount === 0}
            className="w-full h-12 text-base font-semibold font-mono-code bg-neon-cyan text-primary-foreground hover:bg-neon-cyan/90 neon-glow-cyan transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Loading Questions...
              </>
            ) : (
              <>
                Start Quiz
                <ChevronRight className="w-5 h-5 ml-1" />
              </>
            )}
          </Button>
        </QuizCard>
      </main>
    </div>
  );
}
