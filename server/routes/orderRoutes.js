import express from 'express';
import {
  createOrder, getOrderById, updateOrderToPaid,
  getMyOrders, getAllOrders, updateOrderStatus,
} from '../controllers/orderController.js';
import { protect, admin }    from '../middleware/authMiddleware.js';
import { validateOrder }     from '../validators/orderValidator.js';

const router = express.Router();

router.route('/')
  .post(protect, validateOrder, createOrder)
  .get(protect, admin, getAllOrders);

router.get('/myorders',     protect, getMyOrders);
router.get('/:id',          protect, getOrderById);
router.put('/:id/pay',      protect, updateOrderToPaid);
router.put('/:id/status',   protect, admin, updateOrderStatus);

export default router;
