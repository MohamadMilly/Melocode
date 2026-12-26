import { Heading, type HeadingProps } from "@radix-ui/themes";

export function LessonSubSectionHeading({ children, ...props }: HeadingProps) {
  return (
    <Heading
      dir="auto"
      tabIndex={0}
      {...props}
      size={"5"}
      my={"6"}
      as="h3"
      className="border-b-4 text-balance border-[var(--accent-6)] pb-4 w-fit"
    >
      {children}
    </Heading>
  );
}
