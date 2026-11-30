import {
  processProgressAchievement,
  processSubmissionAchievement,
  processStreakAchievement,
} from "../achievement.service.js";
import type { AppEvents } from "../../../shared/types/appEvents.js";

export const handleSubmissionAchievement = ({
  userId,
}: AppEvents["submission-created"]) => processSubmissionAchievement(userId);

export const handleProgressAchievement = ({
  userId,
}: AppEvents["lesson-completed"]) => processProgressAchievement(userId);

export const handleBestStreakUpdated = ({
  userId,
}: AppEvents["best-streak-updated"]) => processStreakAchievement(userId);
