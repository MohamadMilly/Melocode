import { BadRequestError } from "../../shared/errors/categories/BadRequestError.js";
import { QuizAnswerNotFoundError } from "../../shared/errors/QuizAnswerNotFoundError.js";
import { quizRepository } from "../../shared/persistence/quiz.repository.js";
import * as quizDomain from "./quiz.domain.js";

export const getQuizAnswer = async ({
  external_quizId,
  userId,
}: {
  external_quizId: string;
  userId: number;
}) => {
  const quizAnswer = await quizRepository.findQuizAnswerWithUserState(
    external_quizId,
    userId,
  );

  if (!quizAnswer) {
    throw new QuizAnswerNotFoundError();
  }

  if (!quizDomain.canRevealQuizAnswer(quizAnswer)) {
    throw new BadRequestError({
      code: "QUIZ_ANSWER_NOT_AVAILABLE",
      message:
        "يمكنك فقط عرض الإجابة بعد الاستسلام أو الإجابة بشكل صحيح لمزيد من الشرح.",
    });
  }

  return quizAnswer;
};
