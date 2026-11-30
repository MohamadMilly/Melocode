export interface AppEvents {
  "lesson-completed": { userId: number };
  "submission-created": { userId: number };
  "streak-check": { userId: number };
  "best-streak-updated": { userId: number };
}
