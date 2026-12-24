import { getErrorMessage } from "../../shared/utils/getErrorMessage";
import type { AppError } from "../../shared/errors/AppError";
import { Text } from "@radix-ui/themes";
import { CircleX } from "lucide-react";

export function ErrorElement({
  error,
}: {
  error: AppError;
}) {
  const message = getErrorMessage(error);
  return (
    <Text
      as="p"
      dir="auto"
      className="text-red-600 selection:bg-red-600/20! flex items-center gap-1 p-2 rounded-md text-sm bg-red-400/10"
    >
      <CircleX className="shrink-0" size={18} />
      {message}
    </Text>
  );
}
