import asyncHandler from 'express-async-handler';
import crypto from 'crypto';
import User from '../models/User.js';
import { generateAccessToken, generateRefreshToken } from '../utils/generateToken.js';
import { auditLog, logSuspicious } from '../middleware/auditLogger.js';

// Helper – send tokens
const sendTokens = (res, user) => {
  const accessToken  = generateAccessToken(user._id);
  const refreshToken = generateRefreshToken();

  // Store hashed refresh token in DB
  user.refreshToken       = crypto.createHash('sha256').update(refreshToken).digest('hex');
  user.refreshTokenExpiry = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
  user.save({ validateBeforeSave: false });

  // HttpOnly cookie for refresh token
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure:   process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge:   7 * 24 * 60 * 60 * 1000,
  });

  return {
    _id:      user._id,
    name:     user.name,
    email:    user.email,
    phone:    user.phone,
    role:     user.role,
    avatar:   user.avatar,
    wishlist: user.wishlist,
    token:    accessToken,          // short-lived access token
  };
};

// @desc    Register
// @route   POST /api/auth/register
// @access  Public
export const register = asyncHandler(async (req, res) => {
  const { name, email, password, phone, gdprConsent } = req.body;

  if (!name || !email || !password) {
    res.status(400); throw new Error('Please provide all required fields');
  }

  // Input length guards
  if (name.length > 80 || email.length > 120) {
    res.status(400); throw new Error('Input too long');
  }

  const exists = await User.findOne({ email });
  if (exists) {
    // Don't reveal whether email exists – use generic message
    res.status(400); throw new Error('Registration failed. Please check your details.');
  }

  const user = await User.create({
    name, email, password, phone,
    gdprConsent:     !!gdprConsent,
    gdprConsentDate: gdprConsent ? new Date() : undefined,
  });

  res.status(201).json(sendTokens(res, user));
});

// @desc    Login
// @route   POST /api/auth/login
// @access  Public
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400); throw new Error('Email and password are required');
  }

  // Fetch with password field
  const user = await User.findOne({ email }).select('+password +loginAttempts +lockUntil +refreshToken +refreshTokenExpiry');

  if (!user) {
    logSuspicious(req, 'Login attempt with unknown email');
    res.status(401); throw new Error('Invalid credentials');
  }

  // Account lockout check
  if (user.isLocked) {
    await user.incLoginAttempts();
    logSuspicious(req, `Locked account login attempt: ${email}`);
    res.status(423); throw new Error('Account temporarily locked due to too many failed attempts. Try again in 30 minutes.');
  }

  if (!user.isActive) {
    res.status(401); throw new Error('Account deactivated. Contact support.');
  }

  const match = await user.matchPassword(password);
  if (!match) {
    await user.incLoginAttempts();
    logSuspicious(req, `Failed login: ${email}`);
    res.status(401); throw new Error('Invalid credentials');
  }

  // Reset on success
  await user.resetLoginAttempts();

  res.json(sendTokens(res, user));
});

// @desc    Refresh access token using HttpOnly cookie
// @route   POST /api/auth/refresh
// @access  Public (needs refresh cookie)
export const refreshAccessToken = asyncHandler(async (req, res) => {
  const token = req.cookies?.refreshToken;
  if (!token) { res.status(401); throw new Error('No refresh token'); }

  const hashed = crypto.createHash('sha256').update(token).digest('hex');

  const user = await User.findOne({
    refreshToken:       hashed,
    refreshTokenExpiry: { $gt: Date.now() },
  }).select('+refreshToken +refreshTokenExpiry');

  if (!user) {
    res.clearCookie('refreshToken');
    res.status(401); throw new Error('Invalid or expired refresh token');
  }

  res.json({ token: generateAccessToken(user._id) });
});

// @desc    Logout – invalidate refresh token
// @route   POST /api/auth/logout
// @access  Private
export const logout = asyncHandler(async (req, res) => {
  await User.findByIdAndUpdate(req.user._id, {
    $unset: { refreshToken: 1, refreshTokenExpiry: 1 },
  });
  res.clearCookie('refreshToken', { httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production' });
  res.json({ message: 'Logged out successfully' });
});

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
export const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');
  if (!user) { res.status(404); throw new Error('User not found'); }
  res.json(user);
});

// @desc    Forgot password – generate reset token (GDPR safe, hashed)
// @route   POST /api/auth/forgot-password
// @access  Public
export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });

  // Always respond same to prevent email enumeration
  res.json({ message: 'If that email is registered, a reset link has been sent.' });

  if (!user) return;

  const rawToken    = crypto.randomBytes(32).toString('hex');
  const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');

  user.resetPasswordToken  = hashedToken;
  user.resetPasswordExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 min
  await user.save({ validateBeforeSave: false });

  // In production: send email with rawToken link
  // For dev: log the token
  if (process.env.NODE_ENV === 'development') {
    console.log(`🔑 Reset token for ${email}: ${rawToken}`.yellow);
  }
});

// @desc    Reset password using token
// @route   POST /api/auth/reset-password/:token
// @access  Public
export const resetPassword = asyncHandler(async (req, res) => {
  const hashedToken = crypto.createHash('sha256').update(req.params.token).digest('hex');

  const user = await User.findOne({
    resetPasswordToken:  hashedToken,
    resetPasswordExpiry: { $gt: Date.now() },
  }).select('+resetPasswordToken +resetPasswordExpiry');

  if (!user) { res.status(400); throw new Error('Token is invalid or has expired'); }

  user.password            = req.body.password;
  user.resetPasswordToken  = undefined;
  user.resetPasswordExpiry = undefined;
  user.loginAttempts       = 0;
  user.lockUntil           = undefined;
  await user.save();

  res.json({ message: 'Password reset successfully. Please log in.' });
});
