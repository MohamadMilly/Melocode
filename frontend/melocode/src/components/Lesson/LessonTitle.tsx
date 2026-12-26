import { Heading } from "@radix-ui/themes";
import type { ReactNode } from "react";

export function LessonTitle({ children }: { children: ReactNode }) {
  return (
    <Heading
      dir="auto"
      size={"8"}
      my={"6"}
      weight={"medium"}
      className="tracking-tight text-[var(--accent-11)] text-balance"
    >
      {children}
    </Heading>
  );
}
