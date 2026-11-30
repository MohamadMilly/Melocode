import { eventEmitter } from "../../../infrastructure/lib/eventEmitter.js";
import { handleStreakCheck } from "./handlers.js";

eventEmitter.on("streak-check", (payload) => {
  void handleStreakCheck(payload).catch((error: unknown) => {
    console.error("Streak check failed:", error);
  });
});
