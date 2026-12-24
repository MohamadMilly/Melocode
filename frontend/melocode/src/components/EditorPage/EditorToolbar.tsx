import { Flex, Heading, Select, Spinner, Text, Tooltip } from "@radix-ui/themes";
import { Code2, Play, RotateCcw } from "lucide-react";
import {
  EDITOR_LANGUAGE_LIST,
  type EditorLanguage,
} from "../../shared/constants/editor.constants";
import { Button } from "../ui/Button";

type EditorToolbarProps = {
  language: EditorLanguage;
  onLanguageChange: (language: EditorLanguage) => void;
  onRun: () => void;
  onReset: () => void;
  isRunning: boolean;
  hasCode: boolean;
};

export function EditorToolbar({
  language,
  onLanguageChange,
  onRun,
  onReset,
  isRunning,
  hasCode,
}: EditorToolbarProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--gray-5)] bg-[var(--gray-2)]/90 p-3 sm:px-5 sm:py-4 shadow-xs">
      <Flex align="center" gap="3">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--accent-3)] text-[var(--accent-11)]">
          <Code2 size={20} aria-hidden="true" />
        </div>
        <Flex direction="column" gap="1">
          <Heading as="h1" size={{ initial: "4", sm: "5" }} weight="bold">
            محرر الأكواد
          </Heading>
          <Text size="2" color="gray" className="hidden sm:block">
            اكتب وجرّب أكواد JavaScript و C++ مباشرة
          </Text>
        </Flex>
      </Flex>

      <Flex align="center" gap="2" wrap="wrap">
        <Select.Root
          value={language}
          onValueChange={(value) => onLanguageChange(value as EditorLanguage)}
          disabled={isRunning}
        >
          <Select.Trigger
            aria-label="اختر لغة البرمجة"
            className="min-w-[130px]!"
          />
          <Select.Content>
            {EDITOR_LANGUAGE_LIST.map((lang) => (
              <Select.Item key={lang.value} value={lang.value}>
                {lang.label}
              </Select.Item>
            ))}
          </Select.Content>
        </Select.Root>

        <Tooltip content="إعادة الكود الافتراضي">
          <Button
            type="button"
            variant="soft"
            color="gray"
            onClick={onReset}
            disabled={isRunning}
          >
            <RotateCcw size={16} aria-hidden="true" />
            <span className="hidden sm:inline">إعادة تعيين</span>
          </Button>
        </Tooltip>

        <Tooltip content="تشغيل الكود (Ctrl + Enter)">
          <Button
            type="button"
            variant="solid"
            onClick={onRun}
            disabled={isRunning || !hasCode}
          >
            {isRunning ? (
              <Spinner size="1" />
            ) : (
              <Play size={16} aria-hidden="true" />
            )}
            <span>{isRunning ? "جاري التشغيل..." : "تشغيل الكود"}</span>
          </Button>
        </Tooltip>
      </Flex>
    </header>
  );
}
