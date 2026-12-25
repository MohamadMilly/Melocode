import type { ComponentPropsWithoutRef } from "react";

export function LessonTable({
  className = "",
  ...props
}: ComponentPropsWithoutRef<"table">) {
  return (
    <div className="my-6 w-full overflow-x-auto rounded-xl border border-[var(--gray-5)] bg-[var(--gray-1)] shadow-xs">
      <table
        className={`w-full border-collapse text-start text-sm sm:text-[0.95rem] text-[var(--gray-11)] ${className}`}
        {...props}
      />
    </div>
  );
}

export function LessonTableHead({
  className = "",
  ...props
}: ComponentPropsWithoutRef<"thead">) {
  return (
    <thead
      className={`border-b border-[var(--gray-5)] bg-[var(--gray-2)] ${className}`}
      {...props}
    />
  );
}

export function LessonTableBody({
  className = "",
  ...props
}: ComponentPropsWithoutRef<"tbody">) {
  return (
    <tbody className={`divide-y divide-[var(--gray-3)] ${className}`} {...props} />
  );
}

export function LessonTableRow({
  className = "",
  ...props
}: ComponentPropsWithoutRef<"tr">) {
  return (
    <tr
      className={`transition-colors duration-150 hover:bg-[var(--gray-2)]/60 ${className}`}
      {...props}
    />
  );
}

export function LessonTableHeader({
  className = "",
  ...props
}: ComponentPropsWithoutRef<"th">) {
  return (
    <th
      className={`px-4 py-3 text-start align-middle font-semibold whitespace-nowrap text-[var(--gray-12)] ${className}`}
      {...props}
    />
  );
}

export function LessonTableCell({
  className = "",
  ...props
}: ComponentPropsWithoutRef<"td">) {
  return (
    <td
      className={`px-4 py-3.5 text-start align-middle leading-relaxed ${className}`}
      {...props}
    />
  );
}
