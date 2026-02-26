import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import { Difficulty, type Question } from '../backend';

export function useAllQuestions() {
  const { actor, isFetching } = useActor();

  return useQuery<Question[]>({
    queryKey: ['questions', 'all'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllQuestions();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useQuestionsByDifficulty(difficulty: Difficulty) {
  const { actor, isFetching } = useActor();

  return useQuery<Question[]>({
    queryKey: ['questions', 'difficulty', difficulty],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getQuestionsByDifficulty(difficulty);
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export { Difficulty };
