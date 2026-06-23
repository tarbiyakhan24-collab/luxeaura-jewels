import { BaseRepository } from './BaseRepository.js';
import User from '../models/User.js';

export class UserRepository extends BaseRepository {
  constructor() { super(User); }

  async findByEmail(email, withPassword = false) {
    const select = withPassword
      ? '+password +loginAttempts +lockUntil +refreshToken +refreshTokenExpiry'
      : '-password';
    return User.findOne({ email }).select(select);
  }

  async findByRefreshToken(hashedToken) {
    return User.findOne({
      refreshToken:       hashedToken,
      refreshTokenExpiry: { $gt: Date.now() },
    }).select('+refreshToken +refreshTokenExpiry');
  }

  async findByResetToken(hashedToken) {
    return User.findOne({
      resetPasswordToken:  hashedToken,
      resetPasswordExpiry: { $gt: Date.now() },
    }).select('+resetPasswordToken +resetPasswordExpiry');
  }

  async toggleWishlist(userId, productId) {
    const user = await User.findById(userId);
    const isIn = user.wishlist.includes(productId);
    if (isIn) user.wishlist.pull(productId);
    else      user.wishlist.push(productId);
    await user.save({ validateBeforeSave: false });
    return { wishlist: user.wishlist, added: !isIn };
  }
}

export default new UserRepository();
