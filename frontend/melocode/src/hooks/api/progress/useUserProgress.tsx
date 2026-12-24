import { useQuery } from "@tanstack/react-query";
import { apiClient } from "../../../api/api";
import type { GetUserProgressResponse } from "@app/types";
import type { AppError } from "../../../shared/errors/AppError";

const getUserProgress = async (
  userId: number,
): Promise<GetUserProgressResponse> => {
  const response = await apiClient.get(`/users/${userId}/progress`);
  
  return response.data;
};

export function useUserProgresses(userId: number) {
  const { data, isLoading, error } = useQuery<
    GetUserProgressResponse,
    AppError
  >({
    queryKey: ["progresses", userId],
    queryFn: () => getUserProgress(userId),
    staleTime: 5 * 1000 * 60,
  });

  const progresses = data?.progresses ?? [];

  return {
    isLoading,
    progresses,
    error,
    progressFraction: data?.progressFraction ?? 0,
  };
}
