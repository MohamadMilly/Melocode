import { getCppToRunCode } from "./cpp.template";
import { getJsToRunCode } from "./javascript.template";

export const templates: Record<string, Function> = {
  javascript: getJsToRunCode,
  cpp: getCppToRunCode,
};
