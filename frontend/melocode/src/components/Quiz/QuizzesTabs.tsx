import { Button, Flex, Tabs } from "@radix-ui/themes";
import { Quiz } from "./Quiz";
import { useMyLessonSubmissions } from "../../hooks/api/me/useLessonQuizzesSubmissions";
import { QuizSkeleton } from "./skeleton/QuizSkeleton";
import { useLessonQuizzesGiveUps } from "../../hooks/api/me/useLessonQuizzesGiveUps";
import { useCallback, useState } from "react";
import { Expand, Shrink } from "lucide-react";
import type { QuizData } from "../../shared/types/Quiz.types";
import type { QuizSubmission } from "@app/types";

export function QuizzesTabs({
  quizzes,
  slug,
}: {
  quizzes: QuizData[];
  slug: string;
}) {
  const [expanded, setExpanded] = useState<boolean>(false);
  const { submissionsData, isLoading: isLoadingSubmissions } =
    useMyLessonSubmissions(slug);
  const [currentQuiz, setCurrentQuiz] = useState<string>("التمرين-1");

  const { giveUpsData } = useLessonQuizzesGiveUps(slug);

  const quizzesCount = quizzes.length;
  const quizzesNames: string[] = [];

  for (let i = 1; i <= quizzesCount; i++) {
    quizzesNames.push(`التمرين-${i}`);
  }

  const toggleExpand = useCallback(() => {
    setExpanded((prev) => !prev);
  }, []);

  const goNext = () => {
    const nextQuiz = `التمرين-${Number(currentQuiz.split("-")[1]) + 1}`;
    if (quizzesNames.includes(nextQuiz)) {
      setCurrentQuiz(nextQuiz);
    }
  };
  const onValueChange = (value: string) => setCurrentQuiz(value);
  return (
    <Tabs.Root
      className={`overflow-hidden flex flex-col rounded-2xl border border-[var(--gray-6)] bg-[var(--gray-1)] shadow-sm ${expanded ? "fixed inset-0 z-9999 flex h-screen flex-col rounded-none border-0 shadow-none" : ""}`}
      value={currentQuiz}
      onValueChange={onValueChange}
    >
      <Tabs.List
        className={`bg-[var(--gray-2)] px-3 py-1 md:py-2 ${expanded ? "shrink-0" : ""}`}
      >
        <div className="flex w-full items-center justify-between gap-3">
          <div className="flex flex-1 gap-2 overflow-x-auto pb-1">
            {quizzesNames.map((name) => {
              return (
                <Tabs.Trigger
                  key={name}
                  disabled={isLoadingSubmissions}
                  className="rounded-xl border border-transparent px-3 py-2 text-sm font-medium capitalize text-[var(--gray-11)] transition-all data-[state=active]:border-[var(--accent-6)] data-[state=active]:bg-[var(--accent-3)] data-[state=active]:text-[var(--accent-11)] data-[state=active]:shadow-sm"
                  value={name}
                >
                  {name.replace("-", " ")}
                </Tabs.Trigger>
              );
            })}
          </div>
          <Button
            className="shrink-0 rounded-xl hidden! md:block!"
            aria-label={expanded ? "تصغير" : "توسيع"}
            variant="outline"
            color="gray"
            onClick={toggleExpand}
          >
            {expanded ? <Shrink size={20} /> : <Expand size={20} />}
          </Button>
        </div>
      </Tabs.List>

      <Flex
        direction="column"
        className={`
          min-h-0 flex-1 overflow-hidden
          ${
            expanded
              ? "px-3 pb-3 pt-4"
              : "px-1 md:px-3 pb-3 pt-4 overflow-hidden"
          }
        `}
      >
        {isLoadingSubmissions ? (
          <QuizSkeleton name="التمرين-1" />
        ) : (
          quizzes.map((quiz, index) => {
            let submission: QuizSubmission | null = null;

            const thisQuizSubmissionsData = submissionsData.find(
              (submissionData) =>
                submissionData.external_quizId === quiz.quizId,
            );
            const thisQuizGiveUpData = giveUpsData.find(
              (gData) => gData.external_quizId === quiz.quizId,
            );
            const giveUp = thisQuizGiveUpData?.giveUps[0];
            if (thisQuizSubmissionsData) {
              const correctSubmission =
                thisQuizSubmissionsData?.submissions.find((s) => s.isCorrect);
              const wrongSubmission = thisQuizSubmissionsData?.submissions.find(
                (s) => !s.isCorrect,
              );
              submission = correctSubmission ?? wrongSubmission ?? null;
            }
            return (
              <Quiz
                key={quizzesNames[index]}
                expanded={expanded}
                name={quizzesNames[index]}
                quiz={quiz}
                submission={submission}
                giveUpData={giveUp}
                slug={slug}
                goNext={goNext}
              />
            );
          })
        )}
      </Flex>
    </Tabs.Root>
  );
}
