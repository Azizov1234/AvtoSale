import winston from "winston";
import { join } from "path";

const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    winston.format.printf(({ timestamp, level, message }) => {
      return `${timestamp}---${level.toUpperCase()}---${message}`;
    })
  ),
  transports: [
    new winston.transports.File({
      filename: join(process.cwd(), "src", "logs", "logger.txt"),
      level: "error",
    }),
    new winston.transports.Console(),
  ],
});

export default logger;
