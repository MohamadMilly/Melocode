import type {
  GetLessonQuizzesGiveUpsResponse,
} from "@app/types";
import { apiClient } from "../../../api/api";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../../../contexts/AuthContext";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { getErrorMessage } from "../../../shared/utils/getErrorMessage";
import type { AppError } from "../../../shared/errors/AppError";

const getCurrentUserLessonQuizzesGivUps = async (
  slug: string,
): Promise<GetLessonQuizzesGiveUpsResponse> => {
  const response = await apiClient.get(`/me/lessons/${slug}/giveups`);

  return response.data;
};

export function useLessonQuizzesGiveUps(slug: string) {
  const { user } = useAuth();
  const { data, isLoading, error } = useQuery<
    GetLessonQuizzesGiveUpsResponse,
    AppError
  >({
    queryKey: ["me", "lessons", slug, "giveUps"],
    queryFn: () => getCurrentUserLessonQuizzesGivUps(slug),
    enabled: !!slug && !!user,
  });

  useEffect(() => {
    if (error) {
      toast.error(`فشل في جلب الاستسلامات: ${getErrorMessage(error)}`);
    }
  }, [error]);

  const giveUpsData = data?.giveUpsData ?? [];

  return { giveUpsData, isLoading, error };
}
