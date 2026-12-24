import { useCallback, useEffect, useRef, useState } from "react";
import type {
  ConsoleLog,
  ConsoleLogType,
} from "../../shared/types/console.types";

/**
 * Manages console log entries, automatic scroll-to-bottom behavior, and clearing.
 */
export function useLogs() {
  const [logs, setLogs] = useState<ConsoleLog[]>([]);
  const loggerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = loggerRef.current;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [logs]);

  const addLog = useCallback((message: string, type: ConsoleLogType = "LOG") => {
    setLogs((prev) => [...prev, { type, message }]);
  }, []);

  const logOutput = useCallback(
    (message: string) => {
      addLog(message, "LOG");
    },
    [addLog],
  );

  const logError = useCallback(
    (message: string) => {
      addLog(message, "ERROR");
    },
    [addLog],
  );

  const clearLogs = useCallback(() => {
    setLogs([]);
  }, []);

  return {
    logs,
    loggerRef,
    addLog,
    logOutput,
    logError,
    clearLogs,
  };
}
