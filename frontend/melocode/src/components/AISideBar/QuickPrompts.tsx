const DEFAULT_QUICK_PROMPTS = [
  "اشرح لي ما هو المتغير في ++C بطريقة بسيطة",
  "ما الفرق بين = و ==؟",
  "كيف أكتب دالة بسيطة في JavaScript؟",
];

type QuickPromptsProps = {
  prompts?: string[];
  disabled?: boolean;
  onSelect: (prompt: string) => void;
};

export function QuickPrompts({
  prompts = DEFAULT_QUICK_PROMPTS,
  disabled = false,
  onSelect,
}: QuickPromptsProps) {
  return (
    <div className="mt-2 flex w-full max-w-md flex-col gap-2">
      {prompts.map((prompt) => (
        <button
          key={prompt}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(prompt)}
          className="cursor-pointer rounded-xl border border-[var(--gray-4)] bg-[var(--gray-2)]/70 px-3.5 py-2.5 text-start text-sm text-[var(--gray-11)] transition-colors hover:border-[var(--accent-6)] hover:bg-[var(--accent-2)] hover:text-[var(--accent-11)] disabled:opacity-50"
        >
          {prompt}
        </button>
      ))}
    </div>
  );
}
