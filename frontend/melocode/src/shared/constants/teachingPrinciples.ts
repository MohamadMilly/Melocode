import { BookOpen, CheckCircle2, Code2, Lightbulb } from "lucide-react";
import type { TeachingPrinciple } from "../types/landing.types";

export const teachingPrinciples: TeachingPrinciple[] = [
  {
    icon: Lightbulb,
    title: "المشكلة قبل الحل",
    description:
      "نبدأ بموقف واضح يبيّن الحاجة إلى المفهوم، ثم نوجّهك لاكتشاف الحل بدلاً من تقديمه مباشرة.",
  },
  {
    icon: BookOpen,
    title: "الفهم من المبادئ الأولى",
    description:
      "نبني الأفكار بالتدرّج ونربط المفاهيم الجديدة بأساسياتها لتصل إلى النتائج بخطوات منطقية.",
  },
  {
    icon: Code2,
    title: "لماذا وكيف؟",
    description:
      "نشرح سبب استخدام الفكرة وآلية عملها وتفاعلها مع بقية النظام، مع توضيح المصطلحات التقنية عند ظهورها.",
  },
  {
    icon: CheckCircle2,
    title: "التطبيق والتثبيت",
    description:
      "تختتم الدروس بخلاصة موجزة وثلاثة تمارين موجّهة تتناسب مع الموضوع لترسيخ الفهم بالممارسة.",
  },
];
