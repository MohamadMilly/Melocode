import { ExtendedPrismaClient, prisma } from "@/infrastructure/lib/prisma.js";

class LessonRepository {
  constructor(private readonly prisma: ExtendedPrismaClient) {}
  async getLessonBySlug(lessonSlug: string) {
    return this.prisma.lesson.findUnique({
      where: { slug: lessonSlug },
    });
  }
}

export const lessonRepository = new LessonRepository(prisma);
