import express from 'express';
import {
  getUserProfile, updateUserProfile, toggleWishlist,
  getAllUsers, deleteUser, requestAccountDeletion,
} from '../controllers/userController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/profile')
  .get(protect, getUserProfile)
  .put(protect, updateUserProfile);

router.post('/wishlist/:productId',  protect, toggleWishlist);
router.post('/gdpr/delete-request',  protect, requestAccountDeletion);
router.route('/')
  .get(protect, admin, getAllUsers);
router.delete('/:id', protect, admin, deleteUser);

export default router;
