import { Text } from "@radix-ui/themes";
import type { ReactNode } from "react";

export function HighLight({ children }: { children: ReactNode }) {
  return (
    <Text
      as="span"
      dir="auto"
      className="highlight bg-[var(--accent-9)]/20 [unicode-bidi:isolate]! rounded-lg py-[1px] px-1"
    >
      {children}
    </Text>
  );
}
