import type { QuizAnswer } from "@app/types";
import { apiClient } from "../../../api/api";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../../../contexts/AuthContext";
import type { AppError } from "../../../shared/errors/AppError";

const getQuizAnswer = async (quizId: string) => {
  const response = await apiClient.get<{ quizAnswer: QuizAnswer }>(
    `/quizzes/${quizId}`,
  );
  return response.data;
};

export function useQuizAnswer(quizId: string) {
  const { user } = useAuth();
  const { data, isLoading, error, refetch } = useQuery<
    { quizAnswer: QuizAnswer },
    AppError
  >({
    queryKey: ["quizzes", quizId],
    queryFn: () => getQuizAnswer(quizId),
    enabled: !!quizId && !!user,
    retry: false,
  });
  const answer = data ? data.quizAnswer : null;
  return { answer, isLoading, error, refetch };
}
