import React from 'react';
import { cn } from '@/lib/utils';

interface QuizCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: 'cyan' | 'green' | 'none';
}

export function QuizCard({ children, className, glowColor = 'none' }: QuizCardProps) {
  return (
    <div
      className={cn(
        'glass-card rounded-xl p-6 md:p-8',
        glowColor === 'cyan' && 'neon-glow-cyan',
        glowColor === 'green' && 'neon-glow-green',
        className
      )}
    >
      {children}
    </div>
  );
}
