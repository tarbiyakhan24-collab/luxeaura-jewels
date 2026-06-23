import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name:     { type: String, required: true, trim: true, maxlength: 80 },
    email:    { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6, select: false },
    phone:    { type: String, trim: true },
    avatar:   { type: String, default: '' },
    role:     { type: String, enum: ['user', 'admin'], default: 'user' },

    addresses: [{
      street:    String,
      city:      String,
      state:     String,
      country:   String,
      zipCode:   String,
      isDefault: { type: Boolean, default: false },
    }],

    wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],

    // ── Security fields ──────────────────────────────────────────────────────
    refreshToken:        { type: String, select: false },
    refreshTokenExpiry:  { type: Date,   select: false },

    // Brute-force / account lockout
    loginAttempts:  { type: Number, default: 0, select: false },
    lockUntil:      { type: Date,   select: false },

    // Password reset (GDPR-safe – hashed token only)
    resetPasswordToken:   { type: String, select: false },
    resetPasswordExpiry:  { type: Date,   select: false },

    // GDPR
    gdprConsent:     { type: Boolean, default: false },
    gdprConsentDate: { type: Date },
    deletionRequested: { type: Boolean, default: false },

    isActive:  { type: Boolean, default: true },
    lastLogin: { type: Date },
  },
  { timestamps: true }
);

// ── Virtual: is account locked? ──────────────────────────────────────────────
userSchema.virtual('isLocked').get(function () {
  return !!(this.lockUntil && this.lockUntil > Date.now());
});

// ── Pre-save: hash password ───────────────────────────────────────────────────
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// ── Methods ───────────────────────────────────────────────────────────────────
userSchema.methods.matchPassword = async function (entered) {
  return bcrypt.compare(entered, this.password);
};

const MAX_ATTEMPTS = 5;
const LOCK_TIME    = 30 * 60 * 1000; // 30 min

userSchema.methods.incLoginAttempts = async function () {
  // If previous lock has expired, reset
  if (this.lockUntil && this.lockUntil < Date.now()) {
    return this.updateOne({ $set: { loginAttempts: 1 }, $unset: { lockUntil: 1 } });
  }
  const updates = { $inc: { loginAttempts: 1 } };
  if (this.loginAttempts + 1 >= MAX_ATTEMPTS && !this.isLocked) {
    updates.$set = { lockUntil: Date.now() + LOCK_TIME };
  }
  return this.updateOne(updates);
};

userSchema.methods.resetLoginAttempts = function () {
  return this.updateOne({ $set: { loginAttempts: 0, lastLogin: new Date() }, $unset: { lockUntil: 1 } });
};

export default mongoose.model('User', userSchema);
