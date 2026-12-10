import type {
  GetUserProgressResponse,
  LeaderboardSortOrder,
  User,
} from "@app/types";
import { BadRequestError } from "../../shared/errors/categories/BadRequestError.js";
import {
  parseLeaderboardSortOrder,
  sortUsersByStreak,
  sortUsersBySubmissions,
} from "./user.domain.js";
import type { GetUserProgressDto, GetUsersDto } from "./user.dto.js";
import { userRepository, type UserRepository } from "./user.repository.js";
import { UserNotFoundError } from "./errors/UserNotFoundError.js";

export function createUserService(repository: UserRepository) {
  return {
    getUsers: async ({ sortBy }: GetUsersDto) => {
      const sortOrder = parseLeaderboardSortOrder(sortBy);
      if (!sortOrder) {
        throw new BadRequestError({
          code: "UNKNOWN_QUERY_PARAM",
          message: "Unknown query param.",
        });
      }

      if (sortOrder.metric === "progress") {
        return repository.findUsersByProgress(sortOrder.direction);
      }
      if (sortOrder.metric === "streak") {
        const users = await repository.findUsersWithProfiles();
        return sortUsersByStreak(users, sortOrder.direction);
      }

      const users = await repository.findUsersWithCorrectSubmissionCounts();
      return sortUsersBySubmissions(users, sortOrder.direction);
    },

    getUserLessonProgresses: async ({
      userId,
    }: GetUserProgressDto): Promise<GetUserProgressResponse> => {
      const lessonsCount = await repository.findLessonCount();
      const progresses = await repository.findProgressesByUserId(userId);
      const progressFraction = progresses.length / lessonsCount;

      return { progresses, progressFraction };
    },

    findUserByUsername: async (username: string): Promise<User> => {
      const user = await repository.getUserByUsername(username);
      if (!user) {
        throw new UserNotFoundError(username);
      }
      return user;
    },

    updateBestStreakIfHigher: async (
      userId: number,
    ): Promise<number | null> => {
      const user = await repository.findUserById(userId);
      if (!user) {
        throw new UserNotFoundError(userId);
      }

      if (user.streak <= user.bestStreak) {
        return null;
      }

      const updateResult = await repository.updateBestStreak(
        userId,
        user.streak,
      );
      return updateResult.count > 0 ? user.streak : null;
    },
  };
}

export const userService = createUserService(userRepository);
