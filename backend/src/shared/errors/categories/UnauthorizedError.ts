import { HttpError } from "../HttpError.js";

export class UnauthorizedError extends HttpError {
  constructor({ code, message }: { code: string; message: string }) {
    super({ code, message, status: 401 });
  }
}
