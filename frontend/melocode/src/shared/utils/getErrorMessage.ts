import type { ResponseError } from "@app/types";
import type { AxiosError } from "axios";
import { messagesByCode } from "../constants/errorMessages";

export function getErrorMessage(
  error: AxiosError<ResponseError | Error>,
): string {
  const response = error.response;
  let message = "حدث خطأ غير متوقع. يرجى المحاولة لاحقًا.";
  if (!response) {
    message = "تأكد من اتصالك بالإنترنت وحاول مرة أخرى.";
  } else if (response.status >= 500) {
    message = "حدث خطأ في الخادم. يرجى المحاولة لاحقًا.";
  } else {
    const payload = response.data;
    if (payload && "code" in payload) {
      const code = payload.code;
      message = messagesByCode[code] || message;
    }
  }

  return message;
}
