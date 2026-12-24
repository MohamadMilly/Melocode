import type {
  GetLessonResponse,
  UserLessonProgress,
} from "@app/types";
import { apiClient } from "../../../api/api";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { getErrorMessage } from "../../../shared/utils/getErrorMessage";
import type { AppError } from "../../../shared/errors/AppError";

const getLesson = async (slug: string): Promise<GetLessonResponse> => {
  const response = await apiClient.get<GetLessonResponse>(`/lessons/${slug}`);

  return response.data;
};

export function useLesson(slug: string | undefined) {
  const { data, isLoading, error } = useQuery<
    GetLessonResponse,
    AppError
  >({
    queryKey: ["me", "lessons", slug],
    queryFn: () => getLesson(slug as string),
    enabled: !!slug,
  });

  useEffect(() => {
    if (error) {
      toast.error(`فشل في جلب معلومات و تقدم الدرس: ${getErrorMessage(error)}`);
    }
  }, [error]);
  
  const progress = (data?.progress ?? null) as UserLessonProgress | null;
  const hasCompletedAllQuizzes = data?.hasCompletedAllQuizzes ?? false;
  const lesson = data?.lesson ?? null;
  const nextLesson = data?.nextLesson ?? null;
  const previousLesson = data?.previousLesson ?? null;
  return {
    progress,
    lesson,
    hasCompletedAllQuizzes,
    isLoading,
    error,
    nextLesson,
    previousLesson,
  };
}
