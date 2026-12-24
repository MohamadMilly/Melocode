import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useQuizTestCase } from "./useQuizTestCases";
import { useRunCode } from "../online-compiler/useRunCode";
import { useSubmitQuizAnswer } from "./useSubmitQuizAnswer";
import type {
  QuizSubmission,
  QuizTestCase,
  UserQuizOutput,
} from "@app/types";
import { extractFunctionsNames } from "../../../shared/utils/extractFunctionsNames";
import type { Language } from "../../../shared/types/languages.types";
import { templates } from "../../../code_templates";
import type { QuizTestCaseResult } from "../../../shared/types/Quiz.types";
import { toAppError, type AppError } from "../../../shared/errors/AppError";

export function useCheckCodeAnswer(
  quizId: string,
  slug: string,
  language: Language = "javascript",
) {
  const [testCaseResults, setTestCaseResults] = useState<QuizTestCaseResult[]>(
    [],
  );
  const {
    refetch: fetchTestCases,
    isLoading: areTestCasesLoading,
    error: testCasesFetchError,
  } = useQuizTestCase(quizId);

  const {
    mutateAsync: run,
    isPending: isRunningPending,
    error: runCodeError,
  } = useRunCode();

  const {
    mutateAsync: submitAnswer,
    isPending: isAnswerBeingSubmitted,
    error: submissionError,
  } = useSubmitQuizAnswer();

  const checkAnswer = async ({ code }: { code: string }) => {
    if (!quizId) return;
    setTestCaseResults([]);
    const response = await fetchTestCases();
    const testCases: Omit<QuizTestCase, "output">[] =
      response.data?.testCases ?? [];
    const functionNamesMatches = extractFunctionsNames(code, language);

    const functionToBeTestedName =
      functionNamesMatches[functionNamesMatches.length - 1];
    const currentCode = code;

    const codeToRunGenerator = templates[language];
    if (!codeToRunGenerator) {
      throw new Error(
        `Not available language , check the format : ${language}`,
      );
    }
    const codeToRun = codeToRunGenerator({
      currentCode,
      testCases,
      functionToBeTestedName,
    });
    const runCodeOutput = await run({ code: codeToRun, language: language });
    if (runCodeOutput.status === "success") {
      // there is no compile/execustion errors
      const userOutputs: UserQuizOutput[] = JSON.parse(runCodeOutput.output);
      const userOutputByTestCaseId = new Map(
        userOutputs.map(({ testCaseId, output }) => [
          Number(testCaseId),
          output,
        ]),
      );
      setTestCaseResults(
        testCases.map((testCase) => ({
          testCaseId: testCase.id,
          input: testCase.input,
          userOutput: userOutputByTestCaseId.get(testCase.id) ?? null,
        })),
      );

      const { submission } = await submitAnswer({
        language: language,
        content: currentCode,
        userOutputs: userOutputs,
        quizId: quizId,
        slug: slug,
      });
      return submission;
    }
  };

  const {
    isPending,
    error,
    mutateAsync: triggerCheckAnswer,
  } = useMutation<
    QuizSubmission | null | undefined,
    AppError,
    { code: string }
  >({
    mutationKey: ["check-answer"],
    mutationFn: async (variables) => {
      try {
        return await checkAnswer(variables);
      } catch (error) {
        throw toAppError(error);
      }
    },
  });

  return {
    checkAnswer: triggerCheckAnswer,
    isPending,
    error,
    submissionError,
    areTestCasesLoading,
    testCasesFetchError,
    isRunningPending,
    runCodeError,
    isAnswerBeingSubmitted,
    testCaseResults,
  };
}
