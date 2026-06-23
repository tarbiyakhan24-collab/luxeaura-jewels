import productRepo from '../repositories/ProductRepository.js';
import { cacheGet, cacheSet, cacheDel, cacheDelPattern } from '../utils/cache.js';
import { ApiError } from '../utils/ApiError.js';
import logger from '../utils/logger.js';

const CACHE_TTL = 300; // 5 min

class ProductService {

  // ── Get paginated products (with caching) ───────────────────────────────────
  async getProducts(query) {
    const { page = 1, pageSize = 12, sort = '-createdAt', ...rest } = query;
    const cacheKey = `products:${JSON.stringify({ page, pageSize, sort, ...rest })}`;

    const cached = await cacheGet(cacheKey);
    if (cached) {
      logger.debug(`Cache HIT: ${cacheKey}`);
      return cached;
    }

    const filter = productRepo.buildFilter(rest);
    const result = await productRepo.paginate(filter, page, pageSize, sort);

    await cacheSet(cacheKey, result, CACHE_TTL);
    logger.debug(`Cache SET: ${cacheKey}`);
    return result;
  }

  // ── Get single product ───────────────────────────────────────────────────────
  async getProductById(id) {
    const cacheKey = `product:${id}`;
    const cached   = await cacheGet(cacheKey);
    if (cached) return cached;

    const product = await productRepo.findById(id);
    if (!product || !product.isActive) throw ApiError.notFound('Product not found');

    await cacheSet(cacheKey, product, CACHE_TTL);
    return product;
  }

  // ── Get featured ────────────────────────────────────────────────────────────
  async getFeatured(limit = 8) {
    const cacheKey = `products:featured:${limit}`;
    const cached   = await cacheGet(cacheKey);
    if (cached) return cached;

    const data = await productRepo.findFeatured(limit);
    await cacheSet(cacheKey, data, CACHE_TTL);
    return data;
  }

  // ── Create ──────────────────────────────────────────────────────────────────
  async createProduct(data) {
    const product = await productRepo.create(data);
    await cacheDelPattern('products:*');
    logger.info(`Product created: ${product._id} – ${product.name}`);
    return product;
  }

  // ── Update ──────────────────────────────────────────────────────────────────
  async updateProduct(id, data) {
    const product = await productRepo.updateById(id, data);
    if (!product) throw ApiError.notFound('Product not found');
    await cacheDel(`product:${id}`);
    await cacheDelPattern('products:*');
    logger.info(`Product updated: ${id}`);
    return product;
  }

  // ── Soft delete ─────────────────────────────────────────────────────────────
  async deleteProduct(id) {
    const product = await productRepo.updateById(id, { isActive: false });
    if (!product) throw ApiError.notFound('Product not found');
    await cacheDel(`product:${id}`);
    await cacheDelPattern('products:*');
    logger.info(`Product deleted: ${id}`);
    return product;
  }

  // ── Add review ──────────────────────────────────────────────────────────────
  async addReview(productId, userId, userName, { rating, comment }) {
    const product = await productRepo.findById(productId);
    if (!product) throw ApiError.notFound('Product not found');

    const alreadyReviewed = product.reviews?.some(
      (r) => r.user?.toString() === userId.toString()
    );
    if (alreadyReviewed) throw ApiError.conflict('You have already reviewed this product');

    const updated = await productRepo.addReview(productId, {
      user: userId, name: userName, rating: Number(rating), comment,
    });
    await cacheDel(`product:${productId}`);
    return updated;
  }
}

export default new ProductService();
