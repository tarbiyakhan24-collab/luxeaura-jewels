import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import mongoSanitize from 'express-mongo-sanitize';
import xssClean from 'xss-clean';
import hpp from 'hpp';
import cors from 'cors';

// ── 1. CORS ──────────────────────────────────────────────────────────────────
export const corsOptions = cors({
  origin: [
    process.env.CLIENT_URL || 'http://localhost:5173',
    'http://localhost:3000',
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
});

// ── 2. HELMET – Security Headers ─────────────────────────────────────────────
export const helmetConfig = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc:   ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      fontSrc:    ["'self'", 'https://fonts.gstatic.com'],
      imgSrc:     ["'self'", 'data:', 'https://images.unsplash.com', 'https:'],
      scriptSrc:  ["'self'"],
      connectSrc: ["'self'", 'http://localhost:5000'],
    },
  },
  crossOriginEmbedderPolicy: false,
  crossOriginResourcePolicy: { policy: 'cross-origin' },
});

// ── 3. RATE LIMITING ──────────────────────────────────────────────────────────
// General API limiter
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many requests, please try again after 15 minutes.' },
});

// Strict limiter for auth routes (brute-force protection)
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many login attempts. Please try again after 15 minutes.' },
  skipSuccessfulRequests: true,
});

// ── 4. NoSQL INJECTION PREVENTION (Mongo Sanitize) ───────────────────────────
export const mongoSanitizer = mongoSanitize({
  replaceWith: '_',
  onSanitize: ({ req, key }) => {
    console.warn(`⚠️  Sanitized request field: ${key} from ${req.ip}`);
  },
});

// ── 5. XSS PROTECTION ────────────────────────────────────────────────────────
export const xssProtection = xssClean();

// ── 6. HTTP PARAMETER POLLUTION PROTECTION ───────────────────────────────────
export const hppProtection = hpp({
  whitelist: ['sort', 'category', 'keyword', 'page', 'pageSize'],
});
