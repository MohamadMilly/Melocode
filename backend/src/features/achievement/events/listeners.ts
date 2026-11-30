import { eventEmitter } from "../../../infrastructure/lib/eventEmitter.js";
import {
  handleBestStreakUpdated,
  handleProgressAchievement,
  handleSubmissionAchievement,
} from "./handlers.js";

eventEmitter.on("submission-created", handleSubmissionAchievement);
eventEmitter.on("lesson-completed", handleProgressAchievement);
eventEmitter.on("best-streak-updated", handleBestStreakUpdated);
