import userRepo from '../repositories/UserRepository.js';
import { ApiError } from '../utils/ApiError.js';
import { cacheGet, cacheSet, cacheDel } from '../utils/cache.js';
import logger from '../utils/logger.js';

class UserService {

  async getProfile(userId) {
    const cacheKey = `user:${userId}`;
    const cached   = await cacheGet(cacheKey);
    if (cached) return cached;

    const user = await userRepo.findById(userId, '-password');
    if (!user) throw ApiError.notFound('User not found');
    await cacheSet(cacheKey, user, 120);
    return user;
  }

  async updateProfile(userId, updates) {
    const allowed = ['name', 'email', 'phone', 'avatar'];
    const data    = {};
    allowed.forEach((f) => { if (updates[f] !== undefined) data[f] = updates[f]; });

    const user = await userRepo.updateById(userId, data, { new: true, runValidators: true });
    if (!user) throw ApiError.notFound('User not found');
    await cacheDel(`user:${userId}`);
    return user;
  }

  async changePassword(userId, newPassword) {
    const user = await userRepo.model.findById(userId).select('+password');
    if (!user) throw ApiError.notFound('User not found');
    user.password = newPassword;
    await user.save();
    await cacheDel(`user:${userId}`);
    logger.info(`Password changed for user: ${userId}`);
  }

  async toggleWishlist(userId, productId) {
    const result = await userRepo.toggleWishlist(userId, productId);
    await cacheDel(`user:${userId}`);
    return result;
  }

  async getAllUsers(page, pageSize) {
    return userRepo.paginate({ isActive: true }, page, pageSize, '-createdAt', '-password');
  }

  async deactivateUser(userId, adminId) {
    if (userId === adminId) throw ApiError.badRequest('Cannot deactivate your own account');
    const user = await userRepo.updateById(userId, { isActive: false });
    if (!user) throw ApiError.notFound('User not found');
    await cacheDel(`user:${userId}`);
    logger.warn(`User deactivated: ${userId} by admin ${adminId}`);
    return user;
  }

  // GDPR – right to erasure (anonymise)
  async requestDeletion(userId) {
    await userRepo.updateById(userId, {
      deletionRequested: true,
      name:  'Deleted User',
      phone: '',
      avatar: '',
    });
    await cacheDel(`user:${userId}`);
    logger.info(`GDPR deletion requested: ${userId}`);
  }
}

export default new UserService();
