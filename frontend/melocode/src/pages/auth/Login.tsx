import { type SubmitEvent } from "react";
import { Link } from "react-router";
import { useLogin } from "../../hooks/api/auth/useLogin";
import { Form } from "radix-ui";
import { Button, Spinner, Text, TextField } from "@radix-ui/themes";
import { getErrorMessage } from "../../shared/utils/getErrorMessage";

export function LoginPage() {
  const { mutate: login, isPending, error, reset } = useLogin();
  const message = error ? getErrorMessage(error) : null;
  const handleFormSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));

    login({
      username: data.username as string,
      password: data.password as string,
    });
  };

  return (
    <main className="flex items-center justify-center min-h-screen bg-[var(--gray-1)] px-4 py-8">
      <Form.Root
        dir="rtl"
        className="my-auto py-8 px-6 bg-[var(--gray-2)] border border-[var(--gray-5)] max-w-sm w-full min-h-[420px] rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.12)] flex flex-col gap-5"
        onSubmit={handleFormSubmit}
      >
        <div className="text-center mb-1">
          <div className="inline-flex items-center justify-center rounded-full border border-[var(--accent-6)] bg-[var(--accent-3)] px-3 py-1.5 mb-3 shadow-sm">
            <span className="text-[10px] font-bold tracking-[0.28em] text-[var(--accent-11)] uppercase">
              Melocode
            </span>
          </div>

          <h1 className="text-xl font-bold text-[var(--gray-12)] mb-1">
            تسجيل الدخول
          </h1>
          <p className="text-xs text-[var(--gray-10)]">
            أدخل بياناتك للوصول إلى حسابك
          </p>

          {message && (
            <div className="mt-3 p-2.5 bg-red-200/10 text-red-400 rounded-lg text-xs font-medium border">
              <Text as="p">{message}</Text>
            </div>
          )}
        </div>

        <div className="flex rounded-full bg-[var(--gray-3)] p-1 shadow-inner ring-1 ring-[var(--gray-5)]">
          <Link
            to="/login"
            className="flex-1 rounded-full px-3 py-2 text-center text-xs font-semibold text-[var(--gray-12)] bg-[var(--gray-1)] shadow-sm"
          >
            تسجيل الدخول
          </Link>
          <Link
            to="/register"
            className="flex-1 rounded-full px-3 py-2 text-center text-xs font-medium text-[var(--gray-10)] transition hover:text-[var(--gray-12)]"
          >
            إنشاء حساب
          </Link>
        </div>

        <Form.Field name="username" className="flex flex-col gap-1.5">
          <Form.Label className="text-sm font-medium text-[var(--gray-11)]">
            اسم المستخدم
          </Form.Label>

          <Form.Control asChild>
            <TextField.Root
              type="text"
              required
              autoComplete="username"
              disabled={isPending}
              size="3"
              className="w-full transition-all focus-within:ring-2 focus-within:ring-[var(--accent-8)]"
              onChange={() => reset()}
            />
          </Form.Control>

          <Form.Message match="valueMissing" className="text-xs text-red-500">
            أدخل اسم المستخدم الخاص بك.
          </Form.Message>
        </Form.Field>

        <Form.Field name="password" className="flex flex-col gap-1.5">
          <Form.Label className="text-sm font-medium text-[var(--gray-11)]">
            كلمة المرور
          </Form.Label>

          <Form.Control asChild>
            <TextField.Root
              type="password"
              placeholder="••••••••"
              required
              autoComplete="current-password"
              disabled={isPending}
              size="3"
              className="w-full transition-all focus-within:ring-2 focus-within:ring-[var(--accent-8)]"
              onChange={() => reset()}
            />
          </Form.Control>

          <Form.Message match="valueMissing" className="text-xs text-red-500">
            يُرجى إدخال كلمة المرور.
          </Form.Message>
        </Form.Field>

        <Form.Submit asChild>
          <Button
            type="submit"
            disabled={isPending}
            size="3"
            variant="solid"
            className="w-full font-medium shadow-sm mt-auto!"
          >
            {isPending && <Spinner size="2" />}
            {isPending ? "يتم تسجيل الدخول..." : "تسجيل الدخول"}
          </Button>
        </Form.Submit>

        <p className="text-center text-xs text-[var(--gray-10)]">
          ليس لديك حساب؟{" "}
          <Link
            to="/register"
            className="font-semibold text-[var(--accent-11)] hover:underline"
          >
            إنشاء حساب
          </Link>
        </p>
      </Form.Root>
    </main>
  );
}
