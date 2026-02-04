import type { NextFunction, Request, Response } from "express";

export class AppError extends Error {
  public readonly status: number;

  constructor(options: { message: string; status?: number }) {
    const { message, status = 500 } = options;

    super(message);

    this.name = this.constructor.name;
    this.status = status;

    // Error.captureStackTrace(this, this.constructor);
  }
}

export const errorHandler = (
  err: AppError,
  req: Request,
  res: Response,
  // Not an error handler unless 4 parameters
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction,
) => {
  if (err instanceof AppError) {
    return res.status(err.status).json({
      message: err.message,
    });
  }

  console.error("Unhandled error:", err);

  return res.status(500).json({
    error: "INTERNAL_SERVER_ERROR",
    message: "Something went wrong",
  });
};
