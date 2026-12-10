import type { QuizSubmissionType, UserQuizOutput } from "@app/types";
import { eventEmitter } from "../../infrastructure/lib/eventEmitter.js";
import { BadRequestError } from "../../shared/errors/categories/BadRequestError.js";
import { QuizAnswerNotFoundError } from "../../shared/errors/QuizAnswerNotFoundError.js";
import { quizRepository } from "../../shared/persistence/quiz.repository.js";
import { submissionRepository } from "./submission.repository.js";
import * as submissionDomain from "./submission.domain.js";

export const createSubmission = async ({
  content,
  language,
  external_quizId,
  userOutputs,
  userId,
  type,
}: {
  content: string;
  language: string | undefined | null;
  external_quizId: string;
  type: QuizSubmissionType;
  userOutputs: UserQuizOutput[];
  userId: number;
}) => {
  const quiz = await quizRepository.findQuizByExternalId(external_quizId);
  if (!quiz) {
    throw new QuizAnswerNotFoundError();
  }

  const quizAnswerId = quiz.id;
  const giveUpForThisQuiz = await submissionRepository.findGiveUpForUserAndQuiz(
    userId,
    quizAnswerId,
  );
  if (!submissionDomain.canSubmitAfterGiveUp(Boolean(giveUpForThisQuiz))) {
    throw new BadRequestError({
      code: "SUBMISSION_AFTER_GIVE_UP",
      message: "لقد استسلمت لهذا الاختبار. لا يمكنك إرسال حلول جديدة.",
    });
  }

  const testCases =
    await submissionRepository.findTestCasesForQuiz(quizAnswerId);
  if (!submissionDomain.hasTestCases(testCases)) {
    throw new BadRequestError({
      code: "QUIZ_HAS_NO_TEST_CASES",
      message: "هذا الاختبار لا يحتوي على حالات اختبار. ",
    });
  }

  if (type === "MULTIPLE_CHOICE") {
    const existingSubmissions = await submissionRepository.findForUserAndQuiz(
      userId,
      quizAnswerId,
    );
    if (
      submissionDomain.isMultipleChoiceAlreadySubmitted(existingSubmissions)
    ) {
      throw new BadRequestError({
        code: "QUIZ_ALREADY_SUBMITTED",
        message: "لقد أجبت عن هذا السؤال من قبل.",
      });
    }
  }

  const isCorrect = submissionDomain.isSubmissionCorrect({
    type,
    content,
    testCases,
    userOutputs,
  });
  const submission = await submissionRepository.upsertSubmission({
    content,
    language,
    userId,
    quizAnswerId,
    isCorrect,
  });

  if (submission.isCorrect) {
    eventEmitter.emit("submission-created", { userId });
  }
  return submission;
};
