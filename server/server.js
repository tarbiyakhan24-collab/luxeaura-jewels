import express from 'express';
import dotenv from 'dotenv';
import morgan from 'morgan';
import path from 'path';
import cookieParser from 'cookie-parser';
import { fileURLToPath } from 'url';
import colors from 'colors';

import connectDB from './config/db.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';
import {
  corsOptions,
  helmetConfig,
  apiLimiter,
  mongoSanitizer,
  xssProtection,
  hppProtection,
} from './middleware/securityMiddleware.js';

import authRoutes    from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes   from './routes/orderRoutes.js';
import cartRoutes    from './routes/cartRoutes.js';
import userRoutes    from './routes/userRoutes.js';

dotenv.config();
connectDB();

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ── 1. Security headers (Helmet) ─────────────────────────────────────────────
app.use(helmetConfig);

// ── 2. CORS ──────────────────────────────────────────────────────────────────
app.use(corsOptions);

// ── 3. Body parsers ──────────────────────────────────────────────────────────
app.use(express.json({ limit: '10kb' }));          // limit payload size
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(cookieParser());

// ── 4. NoSQL injection sanitization ──────────────────────────────────────────
app.use(mongoSanitizer);

// ── 5. XSS sanitization ──────────────────────────────────────────────────────
app.use(xssProtection);

// ── 6. HTTP Parameter Pollution ──────────────────────────────────────────────
app.use(hppProtection);

// ── 7. Global rate limiting ──────────────────────────────────────────────────
app.use('/api', apiLimiter);

// ── 8. Dev logger ────────────────────────────────────────────────────────────
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// ── 9. Static files ──────────────────────────────────────────────────────────
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ── 10. Routes ───────────────────────────────────────────────────────────────
app.use('/api/auth',     authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders',   orderRoutes);
app.use('/api/cart',     cartRoutes);
app.use('/api/users',    userRoutes);

// ── 11. Health check ─────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({
    message: 'LuxeAura Jewels API is running...',
    status:  'OK',
    env:     process.env.NODE_ENV,
    time:    new Date().toISOString(),
  });
});

// ── 12. Error handlers ───────────────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n✨ LuxeAura Jewels Server running on port ${PORT}`.yellow.bold);
  console.log(`🔒 Security: Helmet + Rate Limit + XSS + NoSQL Sanitize + HPP`.green);
  console.log(`📦 Environment: ${process.env.NODE_ENV}`.cyan);
});
