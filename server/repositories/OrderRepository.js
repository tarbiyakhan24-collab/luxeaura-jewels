import { BaseRepository } from './BaseRepository.js';
import Order from '../models/Order.js';

export class OrderRepository extends BaseRepository {
  constructor() { super(Order); }

  async findUserOrders(userId) {
    return this.find({ user: userId }, { sort: '-createdAt' });
  }

  async findWithUser(id) {
    return Order.findById(id).populate('user', 'name email').lean();
  }

  async getRevenueStats() {
    return Order.aggregate([
      { $match: { isPaid: true } },
      { $group: { _id: null, total: { $sum: '$totalPrice' }, count: { $sum: 1 } } },
    ]);
  }
}

export default new OrderRepository();
