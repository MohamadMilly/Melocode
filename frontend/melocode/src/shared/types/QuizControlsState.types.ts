import type { AppError } from "../errors/AppError";
import type { QuizTestCaseResult } from "./Quiz.types";

export type QuizControlsState = {
  latestResult: { isCorrect: boolean } | null;
  isQuizCompleted: boolean;
  isGivingUp: boolean;
  isSubmitDisabled: boolean;
  statusFlags: {
    areTestCasesLoading: boolean;
    isRunningPending: boolean;
    isSubmitting: boolean;
  };
  testCaseResults: QuizTestCaseResult[];
  errors: {
    runCode: AppError | null;
    testCasesFetch: AppError | null;
    submission: AppError | null;
    giveUp: AppError | null;
  };
  handleSubmit: () => Promise<void>;
  handleGiveUp: () => void;
};
