import { Flex, Text, TextField, Tooltip } from "@radix-ui/themes";
import {
  BrainCircuit,
  LoaderCircle,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useGPT } from "../../hooks/api/ai/useGPT";
import { getAIText } from "../../shared/utils/getAIText";
import type { ChatMessageData } from "../../shared/types/ai.types";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { SideBar } from "../ui/SideBar";
import { ChatInput } from "./ChatInput";
import { ChatMessage } from "./ChatMessage";
import { QuickPrompts } from "./QuickPrompts";

type AISideBarProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function AISideBar({ isOpen, onClose }: AISideBarProps) {
  const [messages, setMessages] = useState<ChatMessageData[]>([]);
  const [search, setSearch] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { mutateAsync, isPending } = useGPT();

  useEffect(() => {
    if (!isOpen) return;
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isPending]);

  async function sendMessage(content: string) {
    setMessages((current) => [...current, { role: "user", content }]);
    try {
      const response = await mutateAsync({
        prompt: content,
        context: messages,
      });
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: getAIText(response),
        },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: "تعذر إرسال الرسالة. يرجى المحاولة مرة أخرى.",
        },
      ]);
    }
  }

  function handleResetConversation() {
    setMessages([]);
    setSearch("");
  }

  const normalizedSearch = search.trim().toLocaleLowerCase();
  
  const visibleMessages = normalizedSearch
    ? messages.filter((message) =>
        message.content.toLocaleLowerCase().includes(normalizedSearch),
      )
    : messages;

  return (
    <SideBar
      isOpen={isOpen}
      onClose={onClose}
      title="مساعد ميلوكود"
      closeLabel="إغلاق المساعد"
      description="رفيقك الذكي لفهم البرمجة وحل المشكلات"
      icon={<BrainCircuit size={20} />}
      headerActions={
        messages.length > 0 ? (
          <Tooltip content="بدء محادثة جديدة">
            <Button
              mx={"1"}
              type="button"
              variant="soft"
              color="gray"
              size="1"
              aria-label="بدء محادثة جديدة"
              onClick={handleResetConversation}
              disabled={isPending}
              className="!h-9 !rounded-xl !px-2.5"
            >
              <RotateCcw size={15} />
              <span className="hidden sm:inline">جديد</span>
            </Button>
          </Tooltip>
        ) : null
      }
    >
      {messages.length > 0 && (
        <div className="border-b border-[var(--gray-4)] bg-[var(--gray-2)]/50 px-4 py-2.5 sm:px-6">
          <Input
            aria-label="ابحث في المحادثة"
            className="!border-[var(--gray-4)] !bg-[var(--gray-1)] !text-[var(--gray-12)]"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="ابحث في المحادثة..."
            type="text"
            value={search}
          >
            <TextField.Slot side="right">
              <Search size={15} className="text-[var(--gray-9)]" />
            </TextField.Slot>
            {search && (
              <TextField.Slot side="left">
                <button
                  type="button"
                  aria-label="مسح البحث"
                  onClick={() => setSearch("")}
                  className="cursor-pointer rounded-md p-0.5 text-[var(--gray-9)] transition-colors hover:text-[var(--gray-12)]"
                >
                  <X size={14} />
                </button>
              </TextField.Slot>
            )}
          </Input>
        </div>
      )}

      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 py-5 sm:px-6">
        {messages.length === 0 ? (
          <Flex
            direction="column"
            align="center"
            justify="center"
            gap="4"
            className="my-auto py-8 text-center"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--accent-6)]/60 bg-[var(--accent-3)] text-[var(--accent-11)] shadow-xs">
              <Sparkles size={24} />
            </div>
            <div className="space-y-1.5 max-w-sm">
              <Text as="p" size="3" weight="bold" className="text-[var(--gray-12)]">
                مرحبًا بك في مساعد ميلوكود
              </Text>
              <Text as="p" size="2" className="leading-relaxed text-[var(--gray-10)]">
                اسألني عن أي مفهوم برمجي، خطأ في الكود، أو اطلب مثالًا تطبيقيًا.
              </Text>
            </div>
            <QuickPrompts disabled={isPending} onSelect={sendMessage} />
          </Flex>
        ) : visibleMessages.length === 0 ? (
          <Flex
            direction="column"
            align="center"
            justify="center"
            gap="3"
            className="my-auto py-10 text-center"
          >
            <Text as="p" size="2" className="text-[var(--gray-10)]">
              لا توجد رسائل مطابقة للبحث &ldquo;{search}&rdquo;
            </Text>
            <Button
              type="button"
              size="1"
              variant="soft"
              color="gray"
              onClick={() => setSearch("")}
            >
              إظهار كل الرسائل
            </Button>
          </Flex>
        ) : (
          visibleMessages.map((message, index) => (
            <ChatMessage key={`${message.role}-${index}`} message={message} />
          ))
        )}

        {isPending && (
          <div className="flex justify-end">
            <div
              className="inline-flex items-center gap-2 rounded-2xl rounded-bl-md border border-[var(--gray-4)] bg-[var(--gray-2)] px-3.5 py-2.5 text-[var(--gray-11)]"
              role="status"
            >
              <LoaderCircle
                size={15}
                className="animate-spin text-[var(--accent-11)]"
              />
              <Text size="2">يفكر المساعد...</Text>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="mt-auto border-t border-[var(--gray-4)] bg-[var(--gray-1)]/95 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md sm:px-6">
        <ChatInput disabled={isPending} onSend={sendMessage} />
      </div>
    </SideBar>
  );
}
