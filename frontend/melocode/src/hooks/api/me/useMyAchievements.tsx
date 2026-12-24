import type { Achievement } from "@app/types";
import { apiClient } from "../../../api/api";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { getErrorMessage } from "../../../shared/utils/getErrorMessage";
import type { AppError } from "../../../shared/errors/AppError";

const getAchievements = async (): Promise<{ achievements: Achievement[] }> => {
  const response = await apiClient.get("/me/achievements");

  return response.data;
};

export function useMyAchievements() {
  const { data, isLoading, error } = useQuery<
    { achievements: Achievement[] },
    AppError
  >({
    queryKey: ["me", "achievements"],
    queryFn: getAchievements,
  });

  useEffect(() => {
    if (error) {
      toast.error(`فشل في جلب الإنجازات: ${getErrorMessage(error)}`);
    }
  }, [error]);

  const achievements = data?.achievements ?? [];

  return { achievements, isLoading, error };
}
