interface HttpErrorType extends Error {
  status: number;
  message: string;
  code: string;
  isOperational: boolean;
}

class HttpError extends Error implements HttpErrorType {
  status: number;
  message: string;
  code: string;
  isOperational: boolean;
  constructor({
    status,
    message,
    code,
  }: {
    status: number;
    message: string;
    code: string;
  }) {
    super(message);
    this.name = new.target.name;
    this.code = code;
    this.status = status;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

export { HttpError, HttpErrorType };
