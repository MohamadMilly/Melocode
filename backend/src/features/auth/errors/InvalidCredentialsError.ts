import { BadRequestError } from "@/shared/errors/categories/BadRequestError.js";

export class InvalidCredentialsError extends BadRequestError {
  constructor() {
    super({
      code: "INVALID_CREDENTIALS",
      message: "اسم المستخدم أو كلمة المرور غير صحيحة.",
    });
  }
}
