# Seed MCQ quiz answers with Prisma-compatible PostgreSQL SQL

Use this prompt to read an MDX lesson and write a rerunnable PostgreSQL SQL query that inserts or updates its quiz data.

## Required inputs

- Lesson MDX file path.
- Target lesson slug.
- Backend Prisma schema path.
- Optional migration file path.

## Instructions

1. Read `backend/prisma/schema.prisma`.
2. Read the lesson frontmatter and extract:
   - `slug`
   - every `quizId`
   - every correct option
   - every correct option letter (`a`, `b`, `c`, or `d`)
3. Read `backend/prisma/migrations/0_init/migration.sql` if enum or table column names need confirmation.
4. Write PostgreSQL SQL that uses the lesson slug to locate or associate its database `Lesson`.
5. Insert or update `QuizAnswer` rows with the exact frontmatter `external_quizId` values.
6. Insert one `TestCase` per quiz.
7. Set MCQ test-case `input` to an empty string.
8. Set `TestCase.output` to the lower-case correct-answer letter:
   - `a`
   - `b`
   - `c`
   - `d`
9. Insert one `QuizAnswerItem` of type `TEXT` per quiz.
10. Set each `QuizAnswerItem.content` exactly to:

```text
الجواب هو : <exact correct option text>
```

11. Set `QuizAnswerItem.language` to `NULL`.
12. Make the SQL rerunnable by using conflict handling or existence checks.
13. Do not create or modify code in the lesson.
14. Do not add `CODE` or `NOTE` answer items for this task.

## Output

Return only the SQL query and a brief explanation of the correct letters and answer texts.

## Validation

- Every `quizId` in the lesson appears exactly once in `QuizAnswer.external_quizId`.
- Every letter corresponds to the correct MCQ option position.
- Every answer item equals `الجواب هو : ` plus the exact correct option text.
- Enum values use `"TEXT"::"QuizAnswerItemType"` or the schema-compatible equivalent.
- Table and column names match the Prisma schema exactly.
