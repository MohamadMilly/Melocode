import type { ReactNode } from "react";
import { PageMain } from "../layout/PageMain";

type EditorLayoutProps = {
  toolbar: ReactNode;
  editor: ReactNode;
  output: ReactNode;
};

export function EditorLayout({ toolbar, editor, output }: EditorLayoutProps) {
  return (
    <PageMain className="flex min-h-[calc(100vh-57px)] max-w-7xl! flex-col gap-4 py-5 sm:py-6">
      <div className="relative z-10 flex flex-1 flex-col gap-4">
        {toolbar}
        <div className="grid flex-1 grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.55fr)_minmax(340px,1fr)] lg:items-stretch">
          {editor}
          {output}
        </div>
      </div>
    </PageMain>
  );
}
