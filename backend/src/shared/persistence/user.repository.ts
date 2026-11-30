import {
  ExtendedPrismaClient,
  prisma,
} from "../../infrastructure/lib/prisma.js";

class UserRepository {
  constructor(private readonly prisma: ExtendedPrismaClient) {}

  async getUserBestStreak(userId: number): Promise<number | null> {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      return null;
    }
    return user.bestStreak;
  }
}

export const userRepository = new UserRepository(prisma);
