import { AchievementFrequency } from "@app/types";

export const frequencyToNumber = {
  ONE: 1,
  TEN: 10,
  HUNDRED: 100,
  THOUSAND: 1000,
};

export const numberToFrequency: Record<number, AchievementFrequency> = {
  1: "ONE",
  10: "TEN",
  100: "HUNDRED",
  1000: "THOUSAND",
};
