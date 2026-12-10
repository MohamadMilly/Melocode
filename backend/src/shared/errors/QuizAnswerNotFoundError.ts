import { NotFoundError } from "./categories/NotFoundError.js";

export class QuizAnswerNotFoundError extends NotFoundError {
  constructor() {
    super({
      code: "QUIZ_ANSWER_NOT_FOUND",
      message: "لم يتم العثور على إجابة هذا الاختبار.",
    });
  }
}
