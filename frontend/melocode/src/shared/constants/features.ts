import {
  BarChart3,
  BookOpen,
  BrainCircuit,
  Code2,
  Map,
  Trophy,
} from "lucide-react";
import AchievementsImage from "../../assets/images/preview/achievements.png";
import AnalyticsImage from "../../assets/images/preview/analytics.png";
import CodeEditorImage from "../../assets/images/preview/code_editor.png";
import LessonImage from "../../assets/images/preview/lesson.png";
import MelocodeAssistantImage from "../../assets/images/preview/melocode_assistant_feature.png";
import ProgressMapImage from "../../assets/images/preview/progress_map.png";
import type { Feature } from "../types/landing.types";

export const features: Feature[] = [
  {
    icon: BookOpen,
    image: LessonImage,
    title: "دروس واضحة",
    description:
      "محتوى مرتب يبني معرفتك بالتدريج، من المفاهيم الأساسية إلى التطبيق.",
  },
  {
    icon: Code2,
    image: CodeEditorImage,
    title: "تطبيق عملي",
    description: "اختبر فهمك من خلال أسئلة وتحديات برمجية قصيرة بعد كل درس.",
  },
  {
    icon: Trophy,
    image: AchievementsImage,
    title: "إنجازات تحفزك",
    description: "اجمع الشارات وكافئ تقدمك مع أهداف صغيرة تشجعك على الاستمرار.",
  },
  {
    icon: Map,
    image: ProgressMapImage,
    title: "خريطة تعلم واضحة",
    description:
      "اعرف خطوتك التالية وانتقل بين الدروس بثقة دون أن تضيع في الطريق.",
  },
  {
    icon: BarChart3,
    image: AnalyticsImage,
    title: "تحليلات تقدمك",
    description:
      "راجع مستواك وتابع عاداتك التعليمية لتعرف أين تتقدم وأين تحتاج إلى ممارسة أكثر.",
  },
  {
    icon: BrainCircuit,
    image: MelocodeAssistantImage,
    imageAlt: "مساعد ميلوكود يشرح نمط Builder Pattern باللغة العربية",
    title: "مساعد ميلوكود",
    description:
      "اطرح أسئلتك البرمجية واحصل على شرح للمفاهيم وأمثلة تساعدك على مواصلة التعلّم.",
  },
];
