import { NotFoundError } from "../../../shared/errors/categories/NotFoundError.js";

export class UserNotFoundError extends NotFoundError {
  constructor(identifier: string | number) {
    super({
      code: "USER_NOT_FOUND",
      message: `User with identifier : ${identifier} is not found`,
    });
  }
}
