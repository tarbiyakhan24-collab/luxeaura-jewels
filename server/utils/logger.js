import winston from 'winston';
import DailyRotateFile from 'winston-daily-rotate-file';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const logDir    = path.join(__dirname, '../logs');

const { combine, timestamp, printf, colorize, errors, json } = winston.format;

// ── Custom console format ────────────────────────────────────────────────────
const consoleFormat = printf(({ level, message, timestamp, stack }) =>
  `${timestamp} [${level}] ${stack || message}`
);

// ── File transports (daily rotate) ──────────────────────────────────────────
const fileTransport = (level, filename) =>
  new DailyRotateFile({
    dirname:       logDir,
    filename:      `${filename}-%DATE%.log`,
    datePattern:   'YYYY-MM-DD',
    zippedArchive: true,
    maxSize:       '20m',
    maxFiles:      '30d',
    level,
    format:        combine(timestamp(), errors({ stack: true }), json()),
  });

const logger = winston.createLogger({
  level:       process.env.NODE_ENV === 'production' ? 'warn' : 'debug',
  exitOnError: false,
  transports: [
    // Console (dev only)
    ...(process.env.NODE_ENV !== 'production'
      ? [new winston.transports.Console({
          format: combine(colorize(), timestamp({ format: 'HH:mm:ss' }), errors({ stack: true }), consoleFormat),
        })]
      : []),
    fileTransport('error', 'error'),
    fileTransport('info',  'combined'),
  ],
});

// Stream for Morgan HTTP logger
logger.stream = { write: (msg) => logger.http(msg.trim()) };

export default logger;
