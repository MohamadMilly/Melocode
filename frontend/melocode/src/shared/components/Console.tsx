import { Flex, Text } from "@radix-ui/themes";
import { Button } from "../../components/ui/Button";
import type { Ref } from "react";
import type { ConsoleLog } from "../types/console.types";

type ConsoleProps = {
  loggerRef: Ref<HTMLDivElement>;
  clear: () => void;
  logs: ConsoleLog[];
  className?: string;
};

export function Console({
  loggerRef = null,
  clear,
  logs,
  className = "max-h-[200px]",
}: ConsoleProps) {
  return (
    <div
      ref={loggerRef}
      className={`relative overflow-y-auto bg-[var(--gray-1)] rounded p-2 flex flex-col gap-1 ${className}`}
    >
      {" "}
      <Flex
        className="pb-1 border-b border-[var(--gray-3)]"
        my={"1"}
        justify={"between"}
        align={"center"}
      >
        <Text
          as="span"
          size={"1"}
          className="uppercase text-[var(--gray-12)] font-medium"
        >
          Console
        </Text>
        <Button disabled={logs.length === 0} size={"1"} onClick={clear}>
          مسح
        </Button>
      </Flex>
      {logs.length > 0 ? (
        <ul className="space-y-1 font-mono text-xs tracking-tight h-full text-[var(--gray-11)]">
          {logs.map((messageData, index) => {
            const isError = messageData.type === "ERROR";

            return (
              <li
                key={index}
                className={`flex items-start gap-2 py-1 px-2 border-l-2 rounded-r transition-colors duration-150 ${
                  isError
                    ? "border-red-500 bg-red-950/20 text-red-500"
                    : "border-blue-500 bg-blue-900/10"
                }`}
              >
                <span
                  className={`inline-block px-1.5 py-0.5 text-[10px] font-bold uppercase rounded tracking-wider ${
                    isError
                      ? "bg-red-500/20 text-red-600"
                      : "bg-blue-500/20 text-blue-400"
                  }`}
                >
                  {messageData.type}
                </span>

                <span className="break-all whitespace-pre-wrap flex-1 pt-0.5">
                  {messageData.message}
                </span>
              </li>
            );
          })}
        </ul>
      ) : (
        <Text className="text-xs text-[var(--gray-11)] text-center italic">
          Console is empty
        </Text>
      )}
    </div>
  );
}
