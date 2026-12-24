import type { Language } from "../types/languages.types";

export type EditorLanguage = Extract<Language, "javascript" | "cpp">;

export type EditorLanguageConfig = {
  value: EditorLanguage;
  label: string;
  fileName: string;
  starterCode: string;
};

export const EDITOR_LANGUAGES: Record<EditorLanguage, EditorLanguageConfig> = {
  javascript: {
    value: "javascript",
    label: "JavaScript",
    fileName: "main.js",
    starterCode: `// اكتب كود JavaScript هنا\nconsole.log("Hello, Melocode!");\n`,
  },
  cpp: {
    value: "cpp",
    label: "C++",
    fileName: "main.cpp",
    starterCode: `#include <iostream>\n\nint main() {\n    std::cout << "Hello, Melocode!" << std::endl;\n    return 0;\n}\n`,
  },
};

export const EDITOR_LANGUAGE_LIST = Object.values(EDITOR_LANGUAGES);
