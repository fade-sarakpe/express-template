import Transport from "winston-transport";
import { config } from "@/config/index";
import winston from "winston";
import { pool } from "@/db/index";
import path from "path";

export class DbTransport extends Transport {
  async log(info: any, callback: () => void) {
    setImmediate(() => this.emit("logged", info));

    const { level, message, timestamp } = info;

    try {
      await pool.query(
        `INSERT INTO logs(level, message, created_at)
         VALUES ($1, $2, $3)`,
        [level, message, timestamp]
      );
    } catch (err) {
      console.error("DB log failed:", err);
    }

    callback();
  }
}
const { combine, timestamp, printf, colorize, errors } = winston.format;

/**
 * Log format
 */
const logFormat = printf(({ level, message, timestamp, stack }) => {
  return `[${timestamp}] ${level}: ${stack || message}`;
});

/**
 * Create logger
 */
export const logger = winston.createLogger({
  level: config.env === "production" ? "info" : "debug",

  format: combine(
    errors({ stack: true }), // capture stack trace
    timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    logFormat
  ),

  transports: [
    // 🔹 Console (dev + prod)
    new winston.transports.Console({
      format: combine(colorize(), logFormat),
    }),

    // 🔹 File (errors only)
    new winston.transports.File({
      filename: path.join("logs", "error.log"),
    }),

    // 🔹 Custom DB transport (critical logs)
    // new DbTransport({
    //   level: "error",
    // }),
  ],

  exitOnError: false,
});
