import { NotFoundError } from "../../../shared/errors/categories/NotFoundError.js";

export class QuizNotFoundError extends NotFoundError {
  constructor() {
    super({
      code: "QUIZ_NOT_FOUND",
      message: "لم يتم العثور على هذا الاختبار",
    });
  }
}
