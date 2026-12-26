import { Button, Flex } from "@radix-ui/themes";
import { ErrorElement } from "../ui/ErrorElement";
import { GiveUpAlertDialog } from "./GiveUpAlertDialog";
import { SubmissionFeedback } from "./QuizSubmissionFeedback";

import { getSubmitButtonLabel } from "../../shared/utils/getSubmitButtonLabel";
import type { QuizControlsState } from "../../shared/types/QuizControlsState.types";

type QuizControlsProps = Pick<
  QuizControlsState,
  | "errors"
  | "latestResult"
  | "isQuizCompleted"
  | "handleSubmit"
  | "statusFlags"
  | "isSubmitDisabled"
  | "isGivingUp"
  | "handleGiveUp"
> & {
  isSolutionVisible: boolean;
  hasAnswer: boolean;
  onToggleSolution: () => void;
};

export function QuizControls({
  isSolutionVisible,
  hasAnswer,
  errors,
  isQuizCompleted,
  handleSubmit,
  statusFlags,
  latestResult,
  isSubmitDisabled,
  isGivingUp,
  onToggleSolution,
  handleGiveUp,
}: QuizControlsProps) {
  return (
    <>
      <SubmissionFeedback
        runCodeError={errors.runCode}
        lastResult={latestResult}
        testCasesFetchError={errors.testCasesFetch}
        submissionError={errors.submission}
      />

      {errors.giveUp && <ErrorElement error={errors.giveUp} />}

      <Flex className="w-full" wrap="wrap" gap="2">
        <Button
          disabled={!isQuizCompleted}
          className="grow! rounded-xl"
          onClick={onToggleSolution}
        >
          {isSolutionVisible ? "إخفاء الحل" : "إظهار الحل"}
        </Button>

        <Button
          className="grow! rounded-xl"
          onClick={handleSubmit}
          disabled={isSubmitDisabled || !hasAnswer}
        >
          {getSubmitButtonLabel(statusFlags)}
        </Button>

        <GiveUpAlertDialog
          onGiveUp={handleGiveUp}
          isGivingUp={isGivingUp}
          disabled={isQuizCompleted}
        />
      </Flex>
    </>
  );
}
