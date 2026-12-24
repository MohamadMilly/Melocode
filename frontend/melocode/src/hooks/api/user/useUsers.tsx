import type {
  GetUsersResponse,
  LeaderboardSortOrder,
} from "@app/types";
import { apiClient } from "../../../api/api";
import { useQuery } from "@tanstack/react-query";
import type { AppError } from "../../../shared/errors/AppError";

const getUsers = async <T extends LeaderboardSortOrder>(
  sortBy: T,
): Promise<GetUsersResponse> => {
  const response = await apiClient.get("/users", {
    params: { sortBy },
  });

  return response.data;
};

export function useUsers(sortBy: LeaderboardSortOrder) {
  const { data, isLoading, error } = useQuery<
    GetUsersResponse,
    AppError
  >({
    queryKey: ["users", sortBy],
    queryFn: () => getUsers(sortBy),
    enabled: !!sortBy,
  });

  const users = data?.users ?? [];

  return { isLoading, error, users };
}
