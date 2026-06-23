import asyncHandler from 'express-async-handler';
import userService from '../services/UserService.js';
import { ApiResponse } from '../utils/ApiResponse.js';

export const getUserProfile = asyncHandler(async (req, res) => {
  const user = await userService.getProfile(req.user._id);
  ApiResponse.success(res, user);
});

export const updateUserProfile = asyncHandler(async (req, res) => {
  if (req.body.password) {
    await userService.changePassword(req.user._id, req.body.password);
    return ApiResponse.success(res, null, 'Password updated successfully');
  }
  const user = await userService.updateProfile(req.user._id, req.body);
  ApiResponse.success(res, user, 'Profile updated');
});

export const toggleWishlist = asyncHandler(async (req, res) => {
  const result = await userService.toggleWishlist(req.user._id, req.params.productId);
  ApiResponse.success(res, result);
});

export const getAllUsers = asyncHandler(async (req, res) => {
  const result = await userService.getAllUsers(
    Number(req.query.page) || 1,
    Number(req.query.pageSize) || 10
  );
  ApiResponse.paginated(res, result.data, result.page, result.pages, result.total);
});

export const deleteUser = asyncHandler(async (req, res) => {
  await userService.deactivateUser(req.params.id, req.user._id.toString());
  ApiResponse.success(res, null, 'User deactivated');
});

// GDPR – right to erasure
export const requestAccountDeletion = asyncHandler(async (req, res) => {
  await userService.requestDeletion(req.user._id);
  ApiResponse.success(res, null, 'Deletion request submitted. Your data will be anonymised within 30 days.');
});
