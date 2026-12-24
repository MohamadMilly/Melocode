import axios from "axios";
import type { ResponseError, serverFormError } from "@app/types";

export type ApiErrorPayload = Partial<ResponseError> & {
  error?: string;
  errors?: serverFormError[];
};

export type AppErrorKind = "network" | "http" | "execution" | "unexpected";

export type AppErrorOptions = {
  kind: AppErrorKind;
  message: string;
  status?: number;
  code?: string;
  payload?: ApiErrorPayload;
  causeError?: unknown;
};

const unexpectedErrorMessage = "حدث خطأ غير متوقع. يرجى المحاولة لاحقًا.";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isServerFormError(value: unknown): value is serverFormError {
  return (
    isRecord(value) &&
    typeof value.field === "string" &&
    typeof value.message === "string"
  );
}

function isApiErrorPayload(value: unknown): value is ApiErrorPayload {
  return (
    isRecord(value) &&
    (value.code === undefined || typeof value.code === "string") &&
    (value.message === undefined || typeof value.message === "string") &&
    (value.error === undefined || typeof value.error === "string") &&
    (value.errors === undefined ||
      (Array.isArray(value.errors) && value.errors.every(isServerFormError)))
  );
}

export class AppError extends Error {
  readonly kind: AppErrorKind;
  readonly status?: number;
  readonly code?: string;
  readonly payload?: ApiErrorPayload;
  readonly causeError?: unknown;

  constructor({
    kind,
    message,
    status,
    code,
    payload,
    causeError,
  }: AppErrorOptions) {
    super(message);
    this.name = "AppError";
    this.kind = kind;
    this.status = status;
    this.code = code;
    this.payload = payload;
    this.causeError = causeError;
  }
}

export function toAppError(error: unknown): AppError {
  if (error instanceof AppError) {
    return error;
  }

  if (axios.isAxiosError(error)) {
    const response = error.response;
    if (!response) {
      return new AppError({
        kind: "network",
        message: "تأكد من اتصالك بالإنترنت وحاول مرة أخرى.",
        causeError: error,
      });
    }

    const payload = isApiErrorPayload(response.data)
      ? response.data
      : undefined;

    return new AppError({
      kind: "http",
      message: error.message,
      status: response.status,
      code: payload?.code,
      payload,
      causeError: error,
    });
  }

  if (error instanceof Error) {
    return new AppError({
      kind: "unexpected",
      message: error.message || unexpectedErrorMessage,
      causeError: error,
    });
  }

  return new AppError({
    kind: "unexpected",
    message: unexpectedErrorMessage,
    causeError: error,
  });
}
