import asyncHandler from 'express-async-handler';
import orderService from '../services/OrderService.js';
import { ApiResponse } from '../utils/ApiResponse.js';

export const createOrder = asyncHandler(async (req, res) => {
  const order = await orderService.createOrder(req.user._id, req.body);
  ApiResponse.created(res, order, 'Order placed successfully');
});

export const getOrderById = asyncHandler(async (req, res) => {
  const order = await orderService.getOrderById(req.params.id, req.user);
  ApiResponse.success(res, order);
});

export const updateOrderToPaid = asyncHandler(async (req, res) => {
  const order = await orderService.markPaid(req.params.id, req.body);
  ApiResponse.success(res, order, 'Payment confirmed');
});

export const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await orderService.getUserOrders(req.user._id);
  ApiResponse.success(res, orders);
});

export const getAllOrders = asyncHandler(async (req, res) => {
  const result = await orderService.getAllOrders(
    Number(req.query.page) || 1,
    Number(req.query.pageSize) || 10
  );
  ApiResponse.paginated(res, result.data, result.page, result.pages, result.total);
});

export const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await orderService.updateStatus(req.params.id, req.body.status);
  ApiResponse.success(res, order, `Order status updated to ${req.body.status}`);
});
