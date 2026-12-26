import type { ReactNode } from "react";

export function OrderedList({ children }: { children: ReactNode }) {
  return (
    <ol dir="auto" className="list-decimal pl-5 space-y-3.5 my-4 mx-5">
      {children}
    </ol>
  );
}
