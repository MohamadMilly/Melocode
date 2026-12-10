import { NotFoundError } from "../../../shared/errors/categories/NotFoundError.js";

export class LessonNotFoundError extends NotFoundError {
  constructor(message = "Lesson is not found.") {
    super({
      code: "LESSON_NOT_FOUND",
      message,
    });
  }
}
