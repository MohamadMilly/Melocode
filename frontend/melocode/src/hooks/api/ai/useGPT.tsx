import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import type {
  AIResponse,
  ChatMessageData,
} from "../../../shared/types/ai.types";
import { SYSTEM_PROMPT } from "../../../shared/constants/chatbot.instructions";
import { toAppError, type AppError } from "../../../shared/errors/AppError";

type FetchAIArgs = {
  prompt: string;
  context: ChatMessageData[];
};

async function fetchAI({
  prompt,
  context,
}: FetchAIArgs): Promise<AIResponse> {
  try {
    const response = await axios.post<AIResponse>(
      import.meta.env.VITE_GPT_AI_API_URL,
      {
        model: "gpt-5",
        messages: [
          {
            role: "system",
            content:
              "You are called Melocode assistant. You must answer programming questions only! , NEVER answer questions out of programming scope!.",
          },
          {
            role: "system",
            content: SYSTEM_PROMPT,
          },
          {
            role: "system",
            content:
              "Assist your response with images from the internet (not generated) for better explanation.",
          },
          ...context,
          {
            role: "user",
            content: prompt,
          },
        ],
        stream: false,
      },
    );

    return response.data;
  } catch (error) {
    throw toAppError(error);
  }
}

export function useGPT() {
  return useMutation<AIResponse, AppError, FetchAIArgs>({
    mutationKey: ["gpt-5"],
    mutationFn: fetchAI,
  });
}
