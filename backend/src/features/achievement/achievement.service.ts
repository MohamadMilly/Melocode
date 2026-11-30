import type { Achievement, AchievementScope } from "@app/types";
import { socketService } from "../../infrastructure/realtime/socketService.js";
import { detemineCurrentFrequency } from "./achievement.domain.js";
import { achievementRepository } from "./achievement.repository.js";
import { userRepository } from "../../shared/persistence/user.repository.js";

async function processAchievement(userId: number, scope: AchievementScope) {
  let achievement: Achievement;
  try {
    const achievementCount =
      scope === "SUBMISSION"
        ? await achievementRepository.countCorrectSubmissions(userId)
        : scope === "STREAK"
          ? await userRepository.getUserBestStreak(userId)
          : await achievementRepository.countCompletedLessons(userId);

    if (achievementCount === null) return;

    const currentFrequency = detemineCurrentFrequency(achievementCount);
    if (!currentFrequency) {
      return;
    }
    const existingAchievement = await achievementRepository.findAchievement(
      userId,
      scope,
      currentFrequency,
    );
    if (existingAchievement) {
      return;
    }
    achievement = await achievementRepository.createAchievement(
      userId,
      scope,
      currentFrequency,
    );
  } catch (error) {
    console.error("Achievement processing failed:", error);
    socketService.sendError(
      "achievement_system",
      "UnExpected error happended while proccessing the achievement",
      userId,
    );
    return;
  }

  if (achievement) {
    socketService.sendAchievement(userId, achievement);
  }
}

export const processSubmissionAchievement = (userId: number) =>
  processAchievement(userId, "SUBMISSION");

export const processProgressAchievement = (userId: number) =>
  processAchievement(userId, "PROGRESS");

export const processStreakAchievement = (userId: number) =>
  processAchievement(userId, "STREAK");