import { Request, Response, NextFunction } from "express";
import { AppError } from "shared/errors/AppError";
import { logger } from "shared/utils/logger";

export const errorMiddleware = ( err: Error, req: Request, res: Response, next: NextFunction ) => {
  const status: number = err instanceof AppError ? err.status : 500;
  const message: string = err instanceof AppError ? err.message : "Internal server error";

  logger.error(`${req.method} path: ${req.originalUrl} >> status: ${status} message: ${message}`);
  return res.status(status).json({
    status,
    message,
  });
};
