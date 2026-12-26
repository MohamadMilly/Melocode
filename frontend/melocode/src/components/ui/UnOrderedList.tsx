import type { ReactNode } from "react";

export function UnOrderedList({ children }: { children: ReactNode }) {
  return <ul dir="auto" className="list-disc pl-5 space-y-3.5 my-4 mx-5">{children}</ul>;
}
