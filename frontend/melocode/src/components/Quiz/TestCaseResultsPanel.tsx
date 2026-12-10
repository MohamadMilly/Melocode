import { Badge, Box, Card, Flex, Heading, Text } from "@radix-ui/themes";
import { ArrowDownToLine, Terminal } from "lucide-react";
import type { ReactNode } from "react";
import type { QuizTestCaseResult } from "../../shared/types/Quiz.types";

type TestCaseResultOutputProps = {
  label: string;
  icon: ReactNode;
  value: string;
  emptyMessage: string;
};

function TestCaseResultOutput({
  label,
  icon,
  value,
  emptyMessage,
}: TestCaseResultOutputProps) {
  const hasValue = value.trim().length > 0;

  return (
    <Flex direction="column" gap="2" className="min-w-0 grow">
      <Flex align="center" gap="2" className="px-1">
        <Box className="text-[var(--accent-11)]">{icon}</Box>
        <Text size="2" weight="bold" className="text-[var(--gray-12)]">
          {label}
        </Text>
      </Flex>

      <Box
        dir={hasValue ? "ltr" : "rtl"}
        className={`max-h-32 min-h-16 overflow-y-auto overscroll-contain rounded-xl border px-4 py-3 text-sm leading-relaxed transition-colors ${
          hasValue
            ? "border-[var(--gray-6)] bg-[var(--gray-1)] text-left font-mono text-[var(--gray-12)] shadow-xs whitespace-pre-wrap break-words"
            : "flex items-center border-dashed border-[var(--gray-5)] bg-[var(--gray-2)]/70 text-right font-sans italic text-[var(--gray-10)]"
        }`}
      >
        {hasValue ? value : emptyMessage}
      </Box>
    </Flex>
  );
}

function TestCaseResultItem({
  result,
  index,
}: {
  result: QuizTestCaseResult;
  index: number;
}) {
  return (
    <li className="list-none">
      <Card
        size="3"
        variant="surface"
        className="border border-[var(--gray-6)] bg-[var(--gray-2)]/60 p-4 shadow-xs transition-colors hover:border-[var(--gray-7)] sm:p-5"
      >
        <Flex direction="column" gap="4">
          <Flex
            align="center"
            justify="between"
            className="border-b border-[var(--gray-5)] pb-3"
          >
            <Flex align="center" gap="3">
              <Badge
                color="lime"
                variant="soft"
                size="2"
                className="shrink-0 rounded-full px-3 py-1 font-mono font-semibold"
              >
                {String(index + 1).padStart(2, "0")}
              </Badge>
              <Heading as="h3" size="3" className="text-[var(--gray-12)]">
                حالة الاختبار {index + 1}
              </Heading>
            </Flex>
          </Flex>

          <Flex wrap={"wrap"} className="min-w-0" gap={"2"}>
            <TestCaseResultOutput
              label="المدخلات"
              icon={<ArrowDownToLine size={15} aria-hidden="true" />}
              value={result.input}
              emptyMessage="لا توجد مدخلات"
            />
            <TestCaseResultOutput
              label="مخرجاتك"
              icon={<Terminal size={15} aria-hidden="true" />}
              value={result.userOutput ?? ""}
              emptyMessage="لم يُنتج الكود مخرجات"
            />
          </Flex>
        </Flex>
      </Card>
    </li>
  );
}

function TestCaseResultsList({ results }: { results: QuizTestCaseResult[] }) {
  return (
    <ol className="flex flex-col gap-5 pb-2">
      {results.map((result, index) => (
        <TestCaseResultItem
          key={result.testCaseId}
          result={result}
          index={index}
        />
      ))}
    </ol>
  );
}

export function TestCaseResultsPanel({
  results,
}: {
  results: QuizTestCaseResult[];
}) {
  if (results.length === 0) return null;

  return (
    <Box
      role="region"
      aria-label="نتائج حالات الاختبار"
      aria-live="polite"
      dir="rtl"
      className="mt-4 h-full overflow-y-auto rounded-2xl bg-[var(--gray-1)]/95 p-2 shadow-lg backdrop-blur-xl sm:p-2"
    >
      <Box className="mx-auto w-full max-w-screen-2xl overflow-hidden rounded-2xl border border-[var(--gray-6)] bg-[var(--gray-1)]">
        <Flex
          align="center"
          justify="between"
          gap="4"
          className="shrink-0 border-b border-[var(--gray-6)] bg-[var(--gray-2)]/80 px-5 py-4 sm:px-6"
        >
          <Flex align="center" gap="4">
            <Box className="grid size-11 shrink-0 place-items-center rounded-xl border border-[var(--accent-7)] bg-[var(--accent-3)] text-[var(--accent-11)] shadow-2xs">
              <Terminal size={20} aria-hidden="true" />
            </Box>
            <Flex direction="column" gap="1">
              <Heading as="h2" size="4" className="text-[var(--gray-12)]">
                نتائج حالات الاختبار
              </Heading>
              <Text size="2" className="text-[var(--gray-11)]">
                مقارنة المدخلات والمخرجات لكل حالة اختبار
              </Text>
            </Flex>
          </Flex>

          <Badge
            color="lime"
            variant="surface"
            size="2"
            className="shrink-0 rounded-full px-3.5 py-1.5 font-medium"
          >
            {results.length} {results.length === 1 ? "حالة" : "حالات"}
          </Badge>
        </Flex>

        <Box className="p-2 sm:p-3">
          <TestCaseResultsList results={results} />
        </Box>
      </Box>
    </Box>
  );
}
