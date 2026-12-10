import { BadRequestError } from "../../shared/errors/categories/BadRequestError.js";
import { QuizNotFoundError } from "./errors/QuizNotFoundError.js";
import { quizRepository } from "../../shared/persistence/quiz.repository.js";
import { giveUpRepository } from "./giveUp.repository.js";

export const giveUpToQuiz = async (
  external_quizId: string,
  userId: number,
) => {
  const quiz = await quizRepository.findQuizByExternalId(external_quizId);
  if (!quiz) {
    throw new QuizNotFoundError();
  }

  const existingCorrectSubmission =
    await giveUpRepository.findCorrectSubmissionForUser(userId, quiz.id);
  if (existingCorrectSubmission) {
    throw new BadRequestError({
      code: "CANNOT_GIVE_UP_SOLVED_QUIZ",
      message: "لا يمكن الاستسلام عن تمرين محلول مسبقا",
    });
  }

  const existingGiveUp = await giveUpRepository.findGiveUpForUserAndQuiz(
    userId,
    quiz.id,
  );
  if (existingGiveUp) {
    throw new BadRequestError({
      code: "ALREADY_GIVEN_UP",
      message: "You have already given up to this lesson",
    });
  }

  return giveUpRepository.createGiveUp(userId, quiz.id);
};
