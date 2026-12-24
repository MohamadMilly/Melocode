import { Badge, Flex, Text } from "@radix-ui/themes";
import { Terminal } from "lucide-react";
import type { Ref } from "react";
import { Console } from "../../shared/components/Console";
import type { ConsoleLog } from "../../shared/types/console.types";

export type RunMeta = {
  status: "success" | "error";
  time?: string;
  exitCode?: number;
};

type OutputPaneProps = {
  logs: ConsoleLog[];
  loggerRef: Ref<HTMLDivElement>;
  clearLogs: () => void;
  isRunning: boolean;
  lastRunMeta: RunMeta | null;
};

export function OutputPane({
  logs,
  loggerRef,
  clearLogs,
  isRunning,
  lastRunMeta,
}: OutputPaneProps) {
  const renderStatusBadge = () => {
    if (isRunning) {
      return (
        <Badge size="1" variant="soft" color="amber">
          جاري التنفيذ...
        </Badge>
      );
    }

    if (!lastRunMeta) {
      return (
        <Badge size="1" variant="soft" color="gray">
          جاهز
        </Badge>
      );
    }

    if (lastRunMeta.status === "success") {
      return (
        <Badge size="1" variant="soft" color="green">
          نجح التنفيذ
        </Badge>
      );
    }

    return (
      <Badge size="1" variant="soft" color="red">
        حدث خطأ
      </Badge>
    );
  };

  return (
    <section
      aria-label="نتائج التشغيل"
      className="flex flex-col overflow-hidden rounded-2xl border border-[var(--gray-6)] bg-[var(--gray-2)] shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--gray-4)] px-4 py-2.5">
        <Flex align="center" gap="2">
          <Terminal size={16} className="text-[var(--accent-11)]" aria-hidden="true" />
          <Text size="2" weight="bold">
            المخرجات
          </Text>
        </Flex>

        <Flex align="center" gap="2">
          {lastRunMeta?.time && !isRunning && (
            <Text size="1" color="gray" dir="ltr" className="font-mono">
              {lastRunMeta.time}s
            </Text>
          )}
          {lastRunMeta?.exitCode !== undefined && !isRunning && (
            <Badge size="1" variant="outline" color="gray" dir="ltr">
              exit {lastRunMeta.exitCode}
            </Badge>
          )}
          {renderStatusBadge()}
        </Flex>
      </div>

      <div dir="ltr" className="flex flex-1 flex-col p-2 min-h-[240px]">
        <Console
          loggerRef={loggerRef}
          clear={clearLogs}
          logs={logs}
          className="flex-1 min-h-[220px] max-h-[420px] lg:max-h-[540px]"
        />
      </div>
    </section>
  );
}
