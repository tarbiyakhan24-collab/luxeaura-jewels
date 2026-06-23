import orderRepo from '../repositories/OrderRepository.js';
import productRepo from '../repositories/ProductRepository.js';
import { ApiError } from '../utils/ApiError.js';
import logger from '../utils/logger.js';

class OrderService {

  async createOrder(userId, orderData) {
    const { items, shippingAddress, paymentMethod, itemsPrice, shippingPrice, taxPrice, totalPrice } = orderData;

    if (!items?.length) throw ApiError.badRequest('No order items');

    // Validate stock for each item
    for (const item of items) {
      const product = await productRepo.findById(item.product);
      if (!product)             throw ApiError.notFound(`Product ${item.product} not found`);
      if (!product.isActive)    throw ApiError.badRequest(`${product.name} is no longer available`);
      if (product.stock < item.quantity)
        throw ApiError.badRequest(`Insufficient stock for "${product.name}"`);
    }

    // Decrement stock (atomic per-item)
    for (const item of items) {
      await productRepo.decrementStock(item.product, item.quantity);
    }

    const order = await orderRepo.create({
      user: userId, items, shippingAddress,
      paymentMethod, itemsPrice, shippingPrice, taxPrice, totalPrice,
    });

    logger.info(`Order created: ${order.orderNumber} by user ${userId}`);
    return order;
  }

  async getOrderById(orderId, requestingUser) {
    const order = await orderRepo.findWithUser(orderId);
    if (!order) throw ApiError.notFound('Order not found');

    const isOwner = order.user?._id?.toString() === requestingUser._id.toString();
    if (!isOwner && requestingUser.role !== 'admin') throw ApiError.forbidden();
    return order;
  }

  async getUserOrders(userId) {
    return orderRepo.findUserOrders(userId);
  }

  async getAllOrders(page = 1, pageSize = 10) {
    return orderRepo.paginate({}, page, pageSize, '-createdAt', '', { path: 'user', select: 'name email' });
  }

  async markPaid(orderId, paymentResult) {
    const order = await orderRepo.findById(orderId);
    if (!order) throw ApiError.notFound('Order not found');

    return orderRepo.updateById(orderId, {
      isPaid: true, paidAt: Date.now(),
      orderStatus: 'Processing', paymentResult,
    });
  }

  async updateStatus(orderId, status) {
    const update = { orderStatus: status };
    if (status === 'Delivered') update.deliveredAt = Date.now();
    const order = await orderRepo.updateById(orderId, update);
    if (!order) throw ApiError.notFound('Order not found');
    logger.info(`Order ${orderId} status → ${status}`);
    return order;
  }
}

export default new OrderService();
