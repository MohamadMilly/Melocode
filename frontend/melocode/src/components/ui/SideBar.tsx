import { Heading, Text } from "@radix-ui/themes";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "./Button";

type SideBarProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  closeLabel: string;
  description?: string;
  icon?: ReactNode;
  headerActions?: ReactNode;
  children: ReactNode;
};

export function SideBar({
  isOpen,
  onClose,
  title,
  closeLabel,
  description,
  icon,
  headerActions,
  children,
}: SideBarProps) {
  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-[1000] ${isOpen ? "" : "pointer-events-none"}`}
    >
      <button
        type="button"
        aria-label={closeLabel}
        onClick={onClose}
        tabIndex={isOpen ? 0 : -1}
        className={`absolute inset-0 h-full w-full border-0 bg-black/40 p-0 backdrop-blur-sm transition-opacity duration-200 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={title}
        inert={!isOpen}
        className={`absolute inset-y-0 right-0 flex w-full max-w-2xl flex-col border-l border-[var(--gray-4)] bg-[var(--gray-1)] text-[var(--gray-12)] shadow-2xl transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between gap-3 border-b border-[var(--gray-4)] bg-[var(--gray-1)]/95 px-4 py-3.5 backdrop-blur-md sm:px-6 sm:py-4">
          <div className="flex items-center gap-3 min-w-0">
            {icon && (
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-6)]/70 bg-[var(--accent-3)] text-[var(--accent-11)] shadow-xs">
                {icon}
              </span>
            )}
            <div className="min-w-0">
              <Heading size="3" as="h2" className="truncate text-[var(--gray-12)]">
                {title}
              </Heading>
              {description && (
                <Text as="p" size="1" className="mt-0.5 truncate text-[var(--gray-10)]">
                  {description}
                </Text>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {headerActions}
            <Button
              aria-label={closeLabel}
              className="!h-9 !w-9 !rounded-xl !border !border-[var(--gray-5)] !bg-[var(--gray-2)] !p-0 !text-[var(--gray-11)] hover:!bg-[var(--gray-4)] hover:!text-[var(--gray-12)]"
              onClick={onClose}
              variant="ghost"
            >
              <X size={18} />
            </Button>
          </div>
        </header>
        {children}
      </aside>
    </div>
  );
}
