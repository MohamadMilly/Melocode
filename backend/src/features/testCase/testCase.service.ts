import { QuizAnswerNotFoundError } from "../../shared/errors/QuizAnswerNotFoundError.js";
import { quizRepository } from "../../shared/persistence/quiz.repository.js";
import { testCaseRepository } from "./testCase.repository.js";

export const getQuizTestCasesInputs = async (external_quizId: string) => {
  const quiz = await quizRepository.findQuizByExternalId(external_quizId);
  if (!quiz) {
    throw new QuizAnswerNotFoundError();
  }

  return testCaseRepository.findInputsForQuiz(quiz.id);
};
