import { Badge, Flex, IconButton, Text, Tooltip } from "@radix-ui/themes";
import { Check, Copy, FileCode2 } from "lucide-react";
import { useState, type KeyboardEvent } from "react";
import { CodeEditor } from "../../shared/components/CodeEditor";
import { modes } from "../../shared/constants/axeEditor.config";
import {
  EDITOR_LANGUAGES,
  type EditorLanguage,
} from "../../shared/constants/editor.constants";

type EditorPaneProps = {
  code: string;
  language: EditorLanguage;
  onChange: (code: string) => void;
  onRunShortcut: () => void;
  isRunning: boolean;
};

export function EditorPane({
  code,
  language,
  onChange,
  onRunShortcut,
  isRunning,
}: EditorPaneProps) {
  const [copied, setCopied] = useState(false);
  const langConfig = EDITOR_LANGUAGES[language];

  const handleCopy = async () => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      if (!isRunning && code.trim()) {
        onRunShortcut();
      }
    }
  };

  return (
    <section
      aria-label="محرر الشيفرة"
      className="flex flex-col overflow-hidden rounded-2xl border border-[var(--gray-6)] bg-[#1a1b26] shadow-sm"
    >
      <div
        dir="ltr"
        className="flex items-center justify-between border-b border-white/10 bg-[#16161e] px-4 py-2.5"
      >
        <Flex align="center" gap="2">
          <FileCode2 size={16} className="text-[var(--accent-10)]" aria-hidden="true" />
          <Text size="2" weight="medium" className="font-mono text-slate-200">
            {langConfig.fileName}
          </Text>
          <Badge size="1" variant="soft" color="gray">
            {langConfig.label}
          </Badge>
        </Flex>

        <Flex align="center" gap="2">
          <Text size="1" className="hidden text-slate-400 sm:inline">
            Ctrl + Enter to run
          </Text>
          <Tooltip content={copied ? "تم النسخ" : "نسخ الكود"}>
            <IconButton
              type="button"
              size="1"
              variant="ghost"
              color="gray"
              aria-label="نسخ الكود"
              onClick={handleCopy}
              disabled={!code}
              className="text-slate-300 hover:text-white"
            >
              {copied ? <Check size={15} /> : <Copy size={15} />}
            </IconButton>
          </Tooltip>
        </Flex>
      </div>

      <div
        dir="ltr"
        className="flex-1 min-h-[340px] lg:min-h-[460px]"
        onKeyDown={handleKeyDown}
      >
        <CodeEditor
          code={code}
          onChange={onChange}
          mode={modes[language]}
          minLines={22}
          maxLines={36}
          className="min-h-[340px] lg:min-h-[460px]"
          placeholder={`Write your ${langConfig.label} code here...`}
        />
      </div>
    </section>
  );
}
