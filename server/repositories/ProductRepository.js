import { BaseRepository } from './BaseRepository.js';
import Product from '../models/Product.js';

export class ProductRepository extends BaseRepository {
  constructor() { super(Product); }

  buildFilter({ keyword, category, featured, newArrival, bestSeller, minPrice, maxPrice }) {
    const filter = { isActive: true };
    if (keyword)    filter.name     = { $regex: keyword, $options: 'i' };
    if (category)   filter.category = category;
    if (featured)   filter.featured   = true;
    if (newArrival) filter.newArrival = true;
    if (bestSeller) filter.bestSeller = true;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    return filter;
  }

  async findFeatured(limit = 8) {
    return this.find({ featured: true, isActive: true }, { limit, sort: '-createdAt' });
  }

  async addReview(productId, review) {
    const product = await Product.findById(productId);
    if (!product) return null;
    product.reviews.push(review);
    product.numReviews = product.reviews.length;
    product.rating     = product.reviews.reduce((a, r) => a + r.rating, 0) / product.reviews.length;
    return product.save();
  }

  async decrementStock(productId, qty) {
    return Product.findByIdAndUpdate(
      productId,
      { $inc: { stock: -qty } },
      { new: true }
    );
  }
}

export default new ProductRepository();
