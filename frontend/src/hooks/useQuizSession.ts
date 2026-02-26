import { useState, useCallback } from 'react';
import { type Question, Difficulty } from '../backend';

export type DifficultyFilter = 'all' | Difficulty;

export interface QuizConfig {
  difficulty: DifficultyFilter;
  questionCount: number;
}

export interface UserAnswer {
  questionId: bigint;
  selectedIndex: number;
  isCorrect: boolean;
}

export type QuizPhase = 'start' | 'quiz' | 'results';

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function useQuizSession() {
  const [phase, setPhase] = useState<QuizPhase>('start');
  const [config, setConfig] = useState<QuizConfig>({ difficulty: 'all', questionCount: 10 });
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const startQuiz = useCallback((allQuestions: Question[], cfg: QuizConfig) => {
    let filtered = allQuestions;
    if (cfg.difficulty !== 'all') {
      filtered = allQuestions.filter(q => q.difficulty === cfg.difficulty);
    }
    const shuffled = shuffleArray(filtered);
    const selected = shuffled.slice(0, Math.min(cfg.questionCount, shuffled.length));
    setQuestions(selected);
    setConfig(cfg);
    setCurrentIndex(0);
    setUserAnswers([]);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setPhase('quiz');
  }, []);

  const selectAnswer = useCallback((index: number) => {
    if (showFeedback) return;
    setSelectedAnswer(index);
    setShowFeedback(true);
  }, [showFeedback]);

  const nextQuestion = useCallback(() => {
    if (selectedAnswer === null) return;
    const currentQuestion = questions[currentIndex];
    const isCorrect = selectedAnswer === Number(currentQuestion.correctAnswer);

    const answer: UserAnswer = {
      questionId: currentQuestion.id,
      selectedIndex: selectedAnswer,
      isCorrect,
    };

    const newAnswers = [...userAnswers, answer];
    setUserAnswers(newAnswers);

    if (currentIndex + 1 >= questions.length) {
      setPhase('results');
    } else {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    }
  }, [selectedAnswer, questions, currentIndex, userAnswers]);

  const retakeQuiz = useCallback(() => {
    setPhase('start');
    setQuestions([]);
    setCurrentIndex(0);
    setUserAnswers([]);
    setSelectedAnswer(null);
    setShowFeedback(false);
  }, []);

  const score = userAnswers.filter(a => a.isCorrect).length;
  const currentQuestion = questions[currentIndex] ?? null;

  return {
    phase,
    config,
    questions,
    currentIndex,
    currentQuestion,
    userAnswers,
    selectedAnswer,
    showFeedback,
    score,
    startQuiz,
    selectAnswer,
    nextQuestion,
    retakeQuiz,
  };
}
