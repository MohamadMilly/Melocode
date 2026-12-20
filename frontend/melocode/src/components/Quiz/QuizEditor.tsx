import { modes } from "../../shared/constants/axeEditor.config";
import type { Language } from "../../shared/types/languages.types";
import { useQuizContext } from "../../contexts/QuizContext";
import { CodeEditor } from "../../shared/components/CodeEditor";

type QuizEditorProps = {
  disabled: boolean;
  language?: Language;
};

export function QuizEditor({
  disabled,
  language = "javascript",
}: QuizEditorProps) {
  const { userAnswer, handleAnswerChange } = useQuizContext();

  const mode = modes[language];
  return (
    <div className="w-full my-2">
      <CodeEditor
        readOnly={disabled}
        code={userAnswer}
        onChange={handleAnswerChange}
        mode={mode}
      />
    </div>
  );
}
