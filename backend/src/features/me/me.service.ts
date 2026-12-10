import { lessonRepository } from "@/shared/persistence/lesson.repository.js";
import { BadRequestError } from "../../shared/errors/categories/BadRequestError.js";
import { QuizAnswerNotFoundError } from "../../shared/errors/QuizAnswerNotFoundError.js";
import { quizRepository } from "../../shared/persistence/quiz.repository.js";
import { QuizNotFoundError } from "./errors/QuizNotFoundError.js";
import { meRepository } from "./me.repository.js";
import { NotFoundError } from "@/shared/errors/categories/NotFoundError.js";

export const getCurrentUser = (userId: number) =>
  meRepository.findCurrentUser(userId);

export const getLessonSubmissions = async (
  userId: number,
  slug: string,
  isCorrect?: boolean,
) => {
  if (!userId || !slug) {
    throw new BadRequestError({
      code: "MISSING_LESSON_SUBMISSION_PARAMS",
      message: "معلومات مطلوبة مفقودة (slug و userId)",
    });
  }
  const lessonExists = await lessonRepository.getLessonBySlug(slug);
  if (!lessonExists) {
    throw new NotFoundError({
      code: "LESSON_NOT_FOUND",
      message: "الدرس غير موجود",
    });
  }
  return quizRepository.findLessonSubmissions(userId, slug, isCorrect);
};

export const getQuizSubmissions = async (
  userId: number,
  externalQuizId: string,
) => {
  const quiz = await quizRepository.findQuizAnswerByExternalId(externalQuizId);
  if (!quiz) {
    throw new QuizAnswerNotFoundError();
  }
  return quizRepository.findQuizSubmissions(userId, quiz.id);
};

export const getQuizGiveUp = async (userId: number, externalQuizId: string) => {
  const quiz = await quizRepository.findQuizAnswerByExternalId(externalQuizId);
  if (!quiz) {
    throw new QuizNotFoundError();
  }
  return quizRepository.findQuizGiveUp(userId, quiz.id);
};

export const getLessonGiveUps = (userId: number, slug: string) =>
  quizRepository.findLessonGiveUps(userId, slug);

export const getUserAchievements = (userId: number) =>
  meRepository.findAchievements(userId);
