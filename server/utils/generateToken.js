import jwt from 'jsonwebtoken';
import crypto from 'crypto';

// ── Access Token (short-lived) ────────────────────────────────────────────────
export const generateAccessToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '15m',
  });

// ── Refresh Token (long-lived, random bytes stored in DB) ────────────────────
export const generateRefreshToken = () => crypto.randomBytes(40).toString('hex');

// Legacy default export (kept for backward compat)
const generateToken = generateAccessToken;
export default generateToken;
