import React from 'react';
import { Trophy, RotateCcw, CheckCircle2, XCircle, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { QuizCard } from './QuizCard';
import { type Question } from '../backend';
import { type UserAnswer } from '../hooks/useQuizSession';

interface QuizResultsProps {
  questions: Question[];
  userAnswers: UserAnswer[];
  onRetake: () => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

export function QuizResults({ questions, userAnswers, onRetake }: QuizResultsProps) {
  const score = userAnswers.filter(a => a.isCorrect).length;
  const total = questions.length;
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  const passed = percentage >= 60;

  const getScoreColor = () => {
    if (percentage >= 80) return 'text-neon-green';
    if (percentage >= 60) return 'text-neon-cyan';
    return 'text-destructive';
  };

  const getScoreMessage = () => {
    if (percentage >= 90) return 'Outstanding! You\'re an AI expert!';
    if (percentage >= 80) return 'Excellent work! Strong AI knowledge!';
    if (percentage >= 70) return 'Good job! Keep learning!';
    if (percentage >= 60) return 'You passed! Room to improve.';
    return 'Keep studying — you\'ll get there!';
  };

  // Circumference for SVG circle
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="animate-fade-slide-in space-y-6">
      {/* Score Summary Card */}
      <QuizCard glowColor={passed ? 'green' : 'none'} className="text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Trophy className={`w-6 h-6 ${passed ? 'text-neon-green' : 'text-muted-foreground'}`} />
          <h2 className="text-xl font-bold">Quiz Complete!</h2>
        </div>

        {/* Circular Progress */}
        <div className="flex justify-center mb-4">
          <div className="relative w-36 h-36">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
              <circle
                cx="60" cy="60" r={radius}
                fill="none"
                stroke="oklch(0.28 0.04 230 / 0.4)"
                strokeWidth="8"
              />
              <circle
                cx="60" cy="60" r={radius}
                fill="none"
                stroke={passed ? 'oklch(0.78 0.2 155)' : 'oklch(0.65 0.22 25)'}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                style={{ transition: 'stroke-dashoffset 1s ease-out' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-3xl font-bold font-mono-code ${getScoreColor()}`}>
                {percentage}%
              </span>
              <span className="text-xs text-muted-foreground font-mono-code">
                {score}/{total}
              </span>
            </div>
          </div>
        </div>

        {/* Pass/Fail Badge */}
        <div className="flex justify-center mb-3">
          <span
            className={`px-4 py-1.5 rounded-full text-sm font-bold font-mono-code border ${
              passed
                ? 'border-neon-green text-neon-green bg-[oklch(0.18_0.06_155/0.3)] neon-glow-green'
                : 'border-destructive text-destructive bg-[oklch(0.18_0.06_25/0.3)]'
            }`}
          >
            {passed ? '✓ PASSED' : '✗ FAILED'}
          </span>
        </div>

        <p className="text-muted-foreground text-sm">{getScoreMessage()}</p>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3 mt-5">
          <div className="p-3 rounded-lg bg-muted/20 border border-border">
            <div className="text-lg font-bold text-neon-green font-mono-code">{score}</div>
            <div className="text-xs text-muted-foreground">Correct</div>
          </div>
          <div className="p-3 rounded-lg bg-muted/20 border border-border">
            <div className="text-lg font-bold text-destructive font-mono-code">{total - score}</div>
            <div className="text-xs text-muted-foreground">Incorrect</div>
          </div>
          <div className="p-3 rounded-lg bg-muted/20 border border-border">
            <div className="text-lg font-bold text-neon-cyan font-mono-code">{total}</div>
            <div className="text-xs text-muted-foreground">Total</div>
          </div>
        </div>
      </QuizCard>

      {/* Retake Button */}
      <Button
        onClick={onRetake}
        className="w-full h-12 text-base font-semibold font-mono-code bg-neon-cyan text-primary-foreground hover:bg-neon-cyan/90 neon-glow-cyan"
      >
        <RotateCcw className="w-4 h-4 mr-2" />
        Retake Quiz
      </Button>

      {/* Per-Question Breakdown */}
      <div>
        <h3 className="text-base font-semibold mb-3 flex items-center gap-2">
          <span className="w-1.5 h-5 rounded-full bg-neon-cyan inline-block" />
          Question Breakdown
        </h3>
        <div className="space-y-3">
          {questions.map((question, qIdx) => {
            const answer = userAnswers[qIdx];
            if (!answer) return null;
            const correctIndex = Number(question.correctAnswer);
            const isCorrect = answer.isCorrect;

            return (
              <QuizCard key={String(question.id)} className="p-4">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-0.5">
                    {isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-neon-green" />
                    ) : (
                      <XCircle className="w-5 h-5 text-destructive" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground mb-2 leading-snug">
                      <span className="font-mono-code text-muted-foreground text-xs mr-2">Q{qIdx + 1}.</span>
                      {question.questionText}
                    </p>
                    <div className="space-y-1.5">
                      {question.options.map((option, oIdx) => {
                        const isUserAnswer = oIdx === answer.selectedIndex;
                        const isCorrectAnswer = oIdx === correctIndex;
                        if (!isUserAnswer && !isCorrectAnswer) return null;

                        return (
                          <div
                            key={oIdx}
                            className={`flex items-center gap-2 px-3 py-2 rounded-md text-xs border ${
                              isCorrectAnswer
                                ? 'bg-[oklch(0.18_0.06_155/0.3)] border-neon-green/50 text-neon-green'
                                : 'bg-[oklch(0.18_0.06_25/0.3)] border-destructive/50 text-destructive'
                            }`}
                          >
                            <span className="font-mono-code font-bold">{OPTION_LABELS[oIdx]}</span>
                            <span className="flex-1">{option}</span>
                            {isCorrectAnswer && (
                              <span className="font-mono-code text-[10px] opacity-70">CORRECT</span>
                            )}
                            {isUserAnswer && !isCorrectAnswer && (
                              <span className="font-mono-code text-[10px] opacity-70">YOUR ANSWER</span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </QuizCard>
            );
          })}
        </div>
      </div>
    </div>
  );
}
