import type {
  GetUsersResponse,
  LeaderboardSortOrder,
  ResponseError,
} from "@app/types";
import { apiClient } from "../../../api/api";
import { useQuery } from "@tanstack/react-query";
import type { AxiosError } from "axios";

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
    any,
    AxiosError<ResponseError>,
    GetUsersResponse
  >({
    queryKey: ["users", sortBy],
    queryFn: () => getUsers(sortBy),
    enabled: !!sortBy,
  });

  const users = data?.users ?? [];

  return { isLoading, error, users };
}
