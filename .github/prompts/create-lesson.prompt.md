---
agent: 'agent'
description: 'a full step by step prompt to create a new lesson in the platform'
---

using the instructions file for writing a lesson here is the exact plan to use
the instructions and the context provided like (links and pdf files) to create a new lesson in frontend/src/lessons with the next appropriate {input:path: paste the path here}

## how to use the context sources:
stick mostly with the pdfs sources attached , and use the others as supplementary and quality pushers for the lesson.

## step by step plan
1. read the resources and context provided collect the useful information from them.
2. create a plan on how the lesson is going to be structured depending on the instructions mentioned in the instructions file (instructions/lessons.isnstructons.md) then ask me about anything missing to complete the lesson for a professional quality or even further instructions.
3. revise the accuracy and how easy the lesson to be understood from the perspictive of a beginner or at least someone who completed the previous lessons in the same path.
4. verify the `.mdx` file compiles cleanly with `vite build` before finishing.

## Common Pitfalls & Solutions (MDX / Lesson Authoring)

1. **MathJax curly braces throwing `ReferenceError` (`n is not defined`)**
   - **Problem:** Because MathJax renders `$...$` at runtime (without `remark-math`), MDX parses unescaped `{...}` outside code blocks/backticks as JavaScript expressions (for example, `$2^{n-1}$` or `$960_{10}$` triggers `ReferenceError: n is not defined` or syntax errors).
   - **Solution:** Always escape curly braces inside MathJax formulas with backslashes: `$2^\{n-1\}$` and `$960_\{10\}$`.

2. **Angle brackets (`<` / `>`) in plain prose**
   - **Problem:** Unescaped `<` or `>` outside backticks/math (such as `<iostream>` or `a < b`) can be parsed by MDX as JSX tags and fail compilation.
   - **Solution:** Wrap identifiers/headers in inline code backticks (`` `<iostream>` ``) and mathematical comparisons in MathJax (`$a < b$`).

3. **TOC slug mismatches & `خلاصة القول`**
   - **Problem:** Adding `خلاصة القول` to `export const toc`, or letting `##` headings drift from their `toc` slugs, breaks navigation.
   - **Solution:** Ensure every `##` heading matches its `toc` `slug` (`rehype-slug` strips punctuation like `:` and `؟` and joins words with `-`), and always end with `#### خلاصة القول` **without** adding it to `toc`.

4. **Images (`<LessonImage />`)**
   - **Problem:** Passing an article/webpage URL (e.g., a Medium post link) instead of a direct image file URL breaks image loading.
   - **Solution:** Only use direct image URLs or local images imported from `src/assets/images/lessons/...` with clear `alt` text.

5. **Premature concepts & incomplete code snippets**
   - **Problem:** Showing operators or types (`=`, `std::string`, initialization) before explaining them, or writing long examples missing required headers like `#include <string>`.
   - **Solution:** Introduce concepts in first-principles order, keep examples short and beginner-friendly, and make sure every C++ snippet includes all headers it needs (`<iostream>`, `<string>`, etc.).
  