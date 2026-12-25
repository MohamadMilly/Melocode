import { Text } from "@radix-ui/themes";
import { ArrowUp } from "lucide-react";
import { useState, type KeyboardEvent, type SubmitEvent } from "react";
import { Button } from "../ui/Button";
import { Textarea } from "../ui/Textarea";

type ChatInputProps = {
  disabled: boolean;
  onSend: (message: string) => void;
};

export function ChatInput({ disabled, onSend }: ChatInputProps) {
  const [message, setMessage] = useState("");

  function submitMessage(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedMessage = message.trim();
    if (!trimmedMessage || disabled) return;

    onSend(trimmedMessage);
    setMessage("");
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  }

  return (
    <div className="space-y-1.5">
      <form
        onSubmit={submitMessage}
        className="flex items-end gap-2 rounded-2xl border border-[var(--gray-5)] bg-[var(--gray-2)]/90 p-2 shadow-sm transition-all focus-within:border-[var(--accent-7)] focus-within:ring-2 focus-within:ring-[var(--accent-4)]/60"
      >
        <Textarea
          aria-label="اكتب رسالتك"
          autoComplete="off"
          className="!min-h-11 !max-h-36 !resize-none !rounded-xl !border-0 !bg-transparent !px-3 !py-2.5 !leading-relaxed !text-[var(--gray-12)] !shadow-none placeholder:!text-[var(--gray-9)] [field-sizing:content] focus:!outline-none focus:!ring-0"
          disabled={disabled}
          onChange={(event) => setMessage(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="اكتب رسالتك..."
          rows={1}
          value={message}
        />
        <Button
          aria-label="إرسال الرسالة"
          className="!h-10 !w-10 !shrink-0 !rounded-xl !bg-[var(--accent-9)] !p-0 !text-[var(--accent-contrast)] hover:!bg-[var(--accent-10)] disabled:!opacity-45"
          disabled={disabled || !message.trim()}
          type="submit"
          variant="solid"
        >
          <ArrowUp size={18} />
        </Button>
      </form>
      <Text as="p" size="1" className="px-1 text-[11px] text-[var(--gray-9)]">
        اضغط Enter للإرسال أو Shift + Enter لسطر جديد
      </Text>
    </div>
  );
}
