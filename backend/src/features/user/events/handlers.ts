import { eventEmitter } from "../../../infrastructure/lib/eventEmitter.js";
import type { AppEvents } from "../../../shared/types/appEvents.js";
import { userService } from "../user.service.js";

export const handleStreakCheck = async ({
  userId,
}: AppEvents["streak-check"]): Promise<void> => {
  const updatedBestStreak = await userService.updateBestStreakIfHigher(userId);
  if (updatedBestStreak === null) {
    return;
  }

  eventEmitter.emit("best-streak-updated", { userId });
};
