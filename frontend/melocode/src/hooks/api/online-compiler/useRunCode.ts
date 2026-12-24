import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { compilers } from "../../../shared/constants/compilers.constants";
import type { Language } from "../../../shared/types/languages.types";
import { AppError, toAppError } from "../../../shared/errors/AppError";

type RunCodeOutput = {
  output: string;
  status: "success" | "error";
  error?: string;
  exit_code: number;
  time: string;
};

const runCode = async ({
  code,
  language,
}: {
  code: string;
  language: Language;
}): Promise<RunCodeOutput> => {
  const compiler = compilers[language];
  try {
    const response = await axios.post<RunCodeOutput>(
      "/api/run-code",
      {
        compiler,
        code: code,
      },
      {
        headers: {
          Authorization: import.meta.env.VITE_ONLINE_COMPILER_API_KEY,
          "Content-Type": "application/json",
        },
      },
    );
    if (response.data.status === "error") {
      throw new AppError({
        kind: "execution",
        message: response.data.error || "حدث خطأ أثناء تنفيذ الكود",
      });
    }
    return response.data;
  } catch (error) {
    throw toAppError(error);
  }
};

export function useRunCode() {
  return useMutation<
    RunCodeOutput,
    AppError,
    { code: string; language: Language }
  >({
    mutationKey: ["run-code"],
    mutationFn: runCode,
    onError: (error) => {
      console.error("Code execution failed:", error);
    },
  });
}
