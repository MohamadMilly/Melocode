import { toAppError } from "../errors/AppError";
import { messagesByCode } from "../constants/errorMessages";

const unexpectedErrorMessage = "حدث خطأ غير متوقع. يرجى المحاولة لاحقًا.";

export function getErrorMessage(error: unknown): string {
  const appError = toAppError(error);
  if (appError.kind === "network") {
    return appError.message;
  }

  if (appError.kind === "http") {
    if (appError.status !== undefined && appError.status >= 500) {
      return "حدث خطأ في الخادم. يرجى المحاولة لاحقًا.";
    }

    if (
      appError.code &&
      Object.prototype.hasOwnProperty.call(messagesByCode, appError.code)
    ) {
      return messagesByCode[appError.code];
    }

    const payloadMessage =
      appError.payload?.error ?? appError.payload?.message;
    if (payloadMessage?.trim()) {
      return payloadMessage;
    }

    return unexpectedErrorMessage;
  }

  if (appError.message.trim()) {
    return appError.message;
  }

  return unexpectedErrorMessage;
}
