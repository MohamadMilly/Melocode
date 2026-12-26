import { Flex, Tabs, Text } from "@radix-ui/themes";
import { QuizTypeBadge } from "./QuizTypeBadge";
import { useCallback, useEffect, useState } from "react";
import { QuizSolution } from "./QuizSolution";
import { useAuth } from "../../contexts/AuthContext";

import { QuizLevelBadge } from "./QuizLevelBadge";
import { QuizQuestion } from "./QuizQuestion";
import type { QuizGiveUp, QuizSubmission } from "@app/types";
import { SubmissionStatusBanner } from "./SubmissionStatusBanner";
import type { QuizData } from "../../shared/types/Quiz.types";
import { QuizProvider } from "../../providers/QuizProvider";
import { QuizControls } from "./QuizControls";
import { useQuizControls } from "../../hooks/utils/useQuizControls";
import { TestCaseResultsPanel } from "./TestCaseResultsPanel";

type QuizProps = {
  name: string;
  quiz: QuizData;
  submission: QuizSubmission | null;
  slug: string;
  giveUpData: QuizGiveUp | undefined;
  expanded?: boolean;
  goNext: () => void;
};

export function Quiz({
  name,
  quiz,
  submission,
  slug,
  giveUpData,
  expanded = false,
  goNext,
}: QuizProps) {
  const { user } = useAuth();
  const [isSolutionVisible, setIsSolutionVisible] = useState<boolean>(false);
  const quizId = quiz.quizId;
  const questionItems = quiz.question.items;
  const codeItem = questionItems.find((item) => item.type === "code");
  const initialStarterCode = codeItem ? codeItem.content : "";

  const [userAnswer, setUserAnswer] = useState<string>(
    initialStarterCode ?? "",
  );

  const hasCorrectSubmission = submission?.isCorrect ?? false;
  const hasGivenUp = !!giveUpData;

  useEffect(() => {
    if (submission) {
      setUserAnswer(submission.content);
    }
  }, [submission]);

  const handleToggleSolution = () => setIsSolutionVisible(!isSolutionVisible);

  const handleAnswerChange = useCallback((newAnswer: string): void => {
    setUserAnswer(newAnswer);
  }, []);

  return (
    <QuizProvider
      handleAnswerChange={handleAnswerChange}
      userAnswer={userAnswer}
      submission={submission}
    >
      <Tabs.Content
        value={name}
        className={`min-h-0 flex-1 rounded-2xl bg-[var(--gray-1)] p-1 data-[state=active]:animate-slideRight
          ${
            expanded
              ? "grid h-full grid-cols-[400px_minmax(0,1fr)] grid-rows-[minmax(0,1fr)] gap-4 overflow-hidden p-4"
              : ""
          }`}
      >
        <Flex
          direction={"column"}
          align={"stretch"}
          gap={"3"}
          mb={"3"}
          className={`order-2 min-h-0 ${
            expanded ? "col-start-2 col-end-3 overflow-y-auto" : ""
          }`}
        >
          {submission && !expanded && (
            <SubmissionStatusBanner
              hasCorrectSubmission={hasCorrectSubmission}
            />
          )}
          <Flex gap={"2"} wrap={"wrap"} align={"center"} justify={"end"}>
            <QuizTypeBadge badge={quiz.badge} />
            <QuizLevelBadge level={quiz.level} />
          </Flex>
          <div className="rounded-xl border border-[var(--gray-6)] bg-[var(--gray-2)] p-3">
            <QuizQuestion
              questionItems={questionItems}
              editorDisabled={hasGivenUp}
            />
          </div>
        </Flex>

        <Flex
          className={`order-1 min-h-0 ${
            expanded ? "col-start-1 col-end-2 overflow-y-auto" : ""
          }`}
          direction={"column"}
          gap={"3"}
          align={"stretch"}
        >
          {submission && expanded && (
            <SubmissionStatusBanner
              hasCorrectSubmission={hasCorrectSubmission}
            />
          )}
          {hasGivenUp && (
            <Text className="rounded-lg border border-[var(--red-6)] bg-[var(--red-2)] px-3 py-2 text-sm text-[var(--red-11)]">
              تم الاستسلام عن هذا التمرين
            </Text>
          )}
          <QuizControlsContent
            quiz={quiz}
            slug={slug}
            hasGivenUp={hasGivenUp}
            goNext={goNext}
            hasAnswer={!!userAnswer}
            isSolutionVisible={isSolutionVisible}
            isAuthenticated={!!user}
            onToggleSolution={handleToggleSolution}
          />

          {isSolutionVisible && <QuizSolution quizId={quizId} />}
        </Flex>
      </Tabs.Content>
    </QuizProvider>
  );
}

type QuizControlsContentProps = {
  quiz: QuizData;
  slug: string;
  hasGivenUp: boolean;
  goNext: () => void;
  hasAnswer: boolean;
  isSolutionVisible: boolean;
  isAuthenticated: boolean;
  onToggleSolution: () => void;
};

function QuizControlsContent({
  quiz,
  slug,
  hasGivenUp,
  goNext,
  hasAnswer,
  isSolutionVisible,
  isAuthenticated,
  onToggleSolution,
}: QuizControlsContentProps) {
  const {
    latestResult,
    isGivingUp,
    isSubmitDisabled,
    isQuizCompleted,
    statusFlags,
    errors,
    testCaseResults,
    handleSubmit,
    handleGiveUp,
  } = useQuizControls({
    quiz,
    slug,
    hasGivenUp,
    goNext,
  });

  return (
    <>
      {isAuthenticated ? (
        <QuizControls
          hasAnswer={hasAnswer}
          isSolutionVisible={isSolutionVisible}
          errors={errors}
          latestResult={latestResult}
          isQuizCompleted={isQuizCompleted}
          handleSubmit={handleSubmit}
          statusFlags={statusFlags}
          isSubmitDisabled={isSubmitDisabled}
          isGivingUp={isGivingUp}
          onToggleSolution={onToggleSolution}
          handleGiveUp={handleGiveUp}
        />
      ) : (
        <Text dir="auto">سجل الدخول أو أنشئ حساب لتتمكن من الإجابة.</Text>
      )}
      <TestCaseResultsPanel results={testCaseResults} />
    </>
  );
}
