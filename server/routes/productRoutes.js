import express from 'express';
import {
  getProducts, getProductById, createProduct,
  updateProduct, deleteProduct, createProductReview, getFeaturedProducts,
} from '../controllers/productController.js';
import { protect, admin } from '../middleware/authMiddleware.js';
import { validateProduct, validateReview } from '../validators/productValidator.js';

const router = express.Router();

router.get('/featured',                             getFeaturedProducts);
router.route('/')
  .get(getProducts)
  .post(protect, admin, validateProduct, createProduct);

router.route('/:id')
  .get(getProductById)
  .put(protect, admin, validateProduct, updateProduct)
  .delete(protect, admin, deleteProduct);

router.post('/:id/reviews', protect, validateReview, createProductReview);

export default router;
