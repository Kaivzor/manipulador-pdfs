import type { ErrorCode } from "./error-code.js";

export class AppError extends Error {
  public readonly code: ErrorCode;
  public readonly stage: string;

  constructor(
    code: ErrorCode,
    stage: string,
    message: string
  ) {
    super(message);

    this.name = "AppError";
    this.code = code;
    this.stage = stage;
  }
}