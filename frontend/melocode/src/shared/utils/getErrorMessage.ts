import type { ResponseError } from "@app/types";
import type { AxiosError } from "axios";

const messagesByCode: Record<string, string> = {
  ALREADY_GIVEN_UP: "لقد استسلمت عن هذا الاختبار بالفعل.",
  CANNOT_GIVE_UP_SOLVED_QUIZ: "لا يمكنك الاستسلام عن تمرين محلول مسبقًا.",
  GIVE_UP_FOREIGN_KEY_ERROR: "حدث خطأ في الخادم. يرجى المحاولة لاحقًا.",
  INVALID_CREDENTIALS: "اسم المستخدم أو كلمة المرور غير صحيحة.",
  INVALID_TOKEN: "رمز التحديث غير صالح. سجّل الدخول مجددًا.",
  LESSON_ACCESS_FORBIDDEN: "غير مسموح لك بالوصول إلى هذا الدرس.",
  LESSON_ALREADY_COMPLETED: "لقد أكملت هذا الدرس بالفعل.",
  LESSON_NOT_FOUND: "الدرس غير موجود.",
  LESSON_QUIZZES_INCOMPLETE: "أكمل جميع أسئلة الدرس أو استسلم قبل إكماله.",
  MISSING_LESSON_SUBMISSION_PARAMS: "معلومات الدرس المطلوبة غير مكتملة.",
  QUIZ_ANSWER_NOT_AVAILABLE:
    "يمكن عرض الإجابة بعد الاستسلام أو الإجابة بشكل صحيح.",
  QUIZ_ANSWER_NOT_FOUND: "لم يتم العثور على إجابة هذا الاختبار.",
  QUIZ_ALREADY_SUBMITTED: "لقد أجبت عن هذا السؤال من قبل.",
  QUIZ_HAS_NO_TEST_CASES: "هذا الاختبار لا يحتوي على حالات اختبار.",
  QUIZ_NOT_FOUND: "لم يتم العثور على هذا الاختبار.",
  ROUTE_NOT_FOUND: "المسار المطلوب غير موجود.",
  SUBMISSION_AFTER_GIVE_UP: "لا يمكنك إرسال حلول بعد الاستسلام عن الاختبار.",
  UNAUTHORIZED: "يلزم تسجيل الدخول للمتابعة.",
  UNKNOWN_QUERY_PARAM: "معامل الترتيب غير صالح.",
  USER_NOT_FOUND: "لم يتم العثور على المستخدم.",
};

export function getErrorMessage(error: AxiosError<ResponseError>) {
  const response = error.response;
   
  if (!response) {
    return error.request
      ? "تعذر الاتصال بالخادم. تحقق من اتصالك وحاول مجددًا."
      : error.message;
  }
  
  if (response.status >= 500) {
    return "حدث خطأ في الخادم. يرجى المحاولة لاحقًا.";
  }

  const payload = response.data;
  return (
    (payload?.code && messagesByCode[payload.code]) ||
    payload?.message ||
    response.statusText ||
    error.message
  );
}


