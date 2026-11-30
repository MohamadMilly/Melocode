import type { Achievement, AchievementFrequency } from "@app/types";
import {

  frequencyToNumber,
  numberToFrequency,
} from "./achievement.constants.js";

export function detemineCurrentFrequency(achievementCount: number): AchievementFrequency {
  if (achievementCount === 0) {
    return numberToFrequency[1];
  }
  const nextAchievementFrequency = 10 ** (achievementCount.toString().length - 1);
  return numberToFrequency[nextAchievementFrequency];
}
