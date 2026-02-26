import React, { useState, useEffect } from 'react';
import { ChevronRight, CheckCircle2, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { QuizCard } from './QuizCard';
import { AnswerExplanation, getExplanation } from './AnswerExplanation';
import { type Question } from '../backend';

interface QuizQuestionProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer: number | null;
  showFeedback: boolean;
  onSelectAnswer: (index: number) => void;
  onNext: () => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

export function QuizQuestion({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  showFeedback,
  onSelectAnswer,
  onNext,
}: QuizQuestionProps) {
  const [animKey, setAnimKey] = useState(0);
  const correctIndex = Number(question.correctAnswer);
  const progress = (questionNumber / totalQuestions) * 100;

  useEffect(() => {
    setAnimKey(prev => prev + 1);
  }, [question.id]);

  function getButtonClass(index: number): string {
    if (!showFeedback) return 'answer-btn';
    if (index === correctIndex) return 'answer-btn selected-correct';
    if (index === selectedAnswer && index !== correctIndex) return 'answer-btn selected-incorrect';
    return 'answer-btn neutral-disabled';
  }

  const isCorrect = selectedAnswer === correctIndex;
  const explanation = getExplanation(question.questionText);

  return (
    <div key={animKey} className="animate-fade-slide-in">
      {/* Progress Header */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-mono-code text-muted-foreground">
            Question <span className="text-neon-cyan font-semibold">{questionNumber}</span> of{' '}
            <span className="text-foreground">{totalQuestions}</span>
          </span>
          <span className="text-sm font-mono-code text-muted-foreground">
            {Math.round(progress)}% complete
          </span>
        </div>
        {/* Progress Bar */}
        <div className="h-1.5 bg-muted/40 rounded-full overflow-hidden">
          <div
            className="h-full progress-bar-fill rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <QuizCard glowColor="cyan" className="mb-4">
        {/* Difficulty Badge */}
        <div className="flex items-center justify-between mb-4">
          <span
            className={`px-2.5 py-1 rounded-full text-xs font-mono-code font-semibold border ${
              question.difficulty === 'easy'
                ? 'border-neon-green text-neon-green bg-[oklch(0.18_0.06_155/0.2)]'
                : question.difficulty === 'medium'
                ? 'border-[oklch(0.75_0.18_50)] text-[oklch(0.75_0.18_50)] bg-[oklch(0.18_0.06_50/0.2)]'
                : 'border-[oklch(0.65_0.22_25)] text-[oklch(0.65_0.22_25)] bg-[oklch(0.18_0.06_25/0.2)]'
            }`}
          >
            {String(question.difficulty).toUpperCase()}
          </span>
          <span className="text-xs font-mono-code text-muted-foreground">
            #{String(question.id)}
          </span>
        </div>

        {/* Question Text */}
        <h2 className="text-lg md:text-xl font-semibold leading-relaxed mb-6 text-foreground">
          {question.questionText}
        </h2>

        {/* Answer Options */}
        <div className="space-y-3">
          {question.options.map((option, index) => (
            <button
              key={index}
              className={getButtonClass(index)}
              onClick={() => onSelectAnswer(index)}
              disabled={showFeedback}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`w-7 h-7 rounded-md flex items-center justify-center text-xs font-bold font-mono-code flex-shrink-0 border transition-colors duration-200 ${
                    showFeedback && index === correctIndex
                      ? 'bg-neon-green/20 border-neon-green text-neon-green'
                      : showFeedback && index === selectedAnswer && index !== correctIndex
                      ? 'bg-destructive/20 border-destructive text-destructive'
                      : 'bg-muted/30 border-border text-muted-foreground'
                  }`}
                >
                  {OPTION_LABELS[index]}
                </span>
                <span className="flex-1 text-sm md:text-base">{option}</span>
                {showFeedback && index === correctIndex && (
                  <CheckCircle2 className="w-5 h-5 text-neon-green flex-shrink-0" />
                )}
                {showFeedback && index === selectedAnswer && index !== correctIndex && (
                  <XCircle className="w-5 h-5 text-destructive flex-shrink-0" />
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Explanation */}
        {showFeedback && (
          <AnswerExplanation explanation={explanation} isCorrect={isCorrect} />
        )}
      </QuizCard>

      {/* Next Button */}
      <Button
        onClick={onNext}
        disabled={!showFeedback}
        className={`w-full h-12 text-base font-semibold font-mono-code transition-all duration-300 ${
          showFeedback
            ? 'bg-neon-cyan text-primary-foreground hover:bg-neon-cyan/90 neon-glow-cyan'
            : 'bg-muted/30 text-muted-foreground cursor-not-allowed border border-border'
        }`}
      >
        {questionNumber === totalQuestions ? (
          <>
            View Results
            <ChevronRight className="w-5 h-5 ml-1" />
          </>
        ) : (
          <>
            Next Question
            <ChevronRight className="w-5 h-5 ml-1" />
          </>
        )}
      </Button>
    </div>
  );
}
