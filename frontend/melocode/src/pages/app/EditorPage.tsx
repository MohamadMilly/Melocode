import { useCallback, useState } from "react";
import { EditorLayout } from "../../components/EditorPage/EditorLayout";
import { EditorPane } from "../../components/EditorPage/EditorPane";
import { EditorToolbar } from "../../components/EditorPage/EditorToolbar";
import {
  OutputPane,
  type RunMeta,
} from "../../components/EditorPage/OutputPane";
import { useRunCode } from "../../hooks/api/online-compiler/useRunCode";
import { useLogs } from "../../hooks/utils/useLogs";
import {
  EDITOR_LANGUAGES,
  type EditorLanguage,
} from "../../shared/constants/editor.constants";
import { getErrorMessage } from "../../shared/utils/getErrorMessage";

export function EditorPage() {
  const [language, setLanguage] = useState<EditorLanguage>("javascript");
  const [codeByLanguage, setCodeByLanguage] = useState<
    Record<EditorLanguage, string>
  >(() => ({
    javascript: EDITOR_LANGUAGES.javascript.starterCode,
    cpp: EDITOR_LANGUAGES.cpp.starterCode,
  }));
  const [lastRunMeta, setLastRunMeta] = useState<RunMeta | null>(null);

  const { mutateAsync: runCode, isPending: isRunning } = useRunCode();
  const { logs, loggerRef, logOutput, logError, clearLogs } = useLogs();

  const currentCode = codeByLanguage[language];

  const handleCodeChange = useCallback(
    (newCode: string) => {
      setCodeByLanguage((prev) => ({
        ...prev,
        [language]: newCode,
      }));
    },
    [language],
  );

  const handleReset = useCallback(() => {
    setCodeByLanguage((prev) => ({
      ...prev,
      [language]: EDITOR_LANGUAGES[language].starterCode,
    }));
  }, [language]);

  const handleRun = useCallback(async () => {
    if (!currentCode.trim() || isRunning) return;

    try {
      const result = await runCode({ code: currentCode, language });
      setLastRunMeta({
        status: "success",
        time: result.time,
        exitCode: result.exit_code,
      });

      const trimmedOutput = result.output.trim();
      logOutput(
        trimmedOutput.length > 0
          ? result.output
          : "Program finished with no output.",
      );
    } catch (error) {
      setLastRunMeta({ status: "error" });
      logError(getErrorMessage(error));
    }
  }, [currentCode, isRunning, language, logError, logOutput, runCode]);

  return (
    <EditorLayout
      toolbar={
        <EditorToolbar
          language={language}
          onLanguageChange={setLanguage}
          onRun={handleRun}
          onReset={handleReset}
          isRunning={isRunning}
          hasCode={currentCode.trim().length > 0}
        />
      }
      editor={
        <EditorPane
          code={currentCode}
          language={language}
          onChange={handleCodeChange}
          onRunShortcut={handleRun}
          isRunning={isRunning}
        />
      }
      output={
        <OutputPane
          logs={logs}
          loggerRef={loggerRef}
          clearLogs={clearLogs}
          isRunning={isRunning}
          lastRunMeta={lastRunMeta}
        />
      }
    />
  );
}
