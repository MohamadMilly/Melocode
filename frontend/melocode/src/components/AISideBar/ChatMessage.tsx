import type { ChatMessageData } from "../../shared/types/ai.types";
import { DynamicMarkdown } from "../ui/DynamicMdx";
import { MDXProvider } from "@mdx-js/react";
import { markDownComponents } from "../Lesson/MarkDownComponents";
import { Text } from "@radix-ui/themes";
import { BrainCircuit } from "lucide-react";
import { ErrorBoundary } from "react-error-boundary";

export function ChatMessage({ message }: { message: ChatMessageData }) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex items-end gap-2 ${isUser ? "justify-start" : "justify-end"}`}
    >
      <div
        className={`max-w-[99%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-xs ${
          isUser
            ? "rounded-br-sm border border-[var(--accent-6)]/75 bg-[var(--accent-3)] text-[var(--gray-12)]"
            : "rounded-bl-sm border border-[var(--gray-4)] bg-[var(--gray-2)]/90 text-[var(--gray-12)] [&>*:last-child]:!mb-0"
        }`}
      >
        {isUser ? (
          <Text as="p" size="2" className="whitespace-pre-wrap leading-relaxed">
            {message.content}
          </Text>
        ) : (
          <ErrorBoundary fallback={<Text size="2">حدث خطأ غير متوقع</Text>}>
            <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium text-[var(--accent-11)]">
              <BrainCircuit size={13} aria-hidden="true" />
              <span>المعلّم</span>
            </div>
            <div dir="auto" className="[&>*:last-child]:!mb-0">
              <MDXProvider components={markDownComponents}>
                <DynamicMarkdown rawText={message.content} />
              </MDXProvider>
            </div>
          </ErrorBoundary>
        )}
      </div>
    </div>
  );
}
