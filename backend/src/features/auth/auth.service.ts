import bcrypt from "bcryptjs";
import { InvalidCredentialsError } from "./errors/InvalidCredentialsError.js";
import type { CreateAuthUserDto } from "./auth.dto.js";
import { authRepository } from "./auth.repository.js";

export const authService = {
  createUser: async ({ fullname, username, password }: CreateAuthUserDto) => {
    const hashedPassword = await bcrypt.hash(password, 10);
    return authRepository.createUser({
      fullname,
      username,
      hashedPassword,
    });
  },

  validateCredentials: async (username: string, password: string) => {
    const user = await authRepository.getUserByUsername(username);
    // Dummy hash , it prevents timing attacks by ensuring that the time taken to compare passwords is consistent, 
    // regardless of whether the user exists or not.
    const passwordHash =
      user?.password ??
      "$2b$10$abcdefghijklmnopqrstuvwxABCDEFGHIJKLMNOPQRSTUVwxy";
    const isValidPassword = await bcrypt.compare(password, passwordHash);

    if (!user || !isValidPassword) { 
      throw new InvalidCredentialsError();
    }

    return user;
  },
};
