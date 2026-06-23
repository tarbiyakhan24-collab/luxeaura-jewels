import asyncHandler from 'express-async-handler';
import productService from '../services/ProductService.js';
import { ApiResponse } from '../utils/ApiResponse.js';

// GET /api/v1/products
export const getProducts = asyncHandler(async (req, res) => {
  const result = await productService.getProducts(req.query);
  ApiResponse.paginated(res, result.data, result.page, result.pages, result.total);
});

// GET /api/v1/products/featured
export const getFeaturedProducts = asyncHandler(async (req, res) => {
  const products = await productService.getFeatured(Number(req.query.limit) || 8);
  ApiResponse.success(res, products);
});

// GET /api/v1/products/:id
export const getProductById = asyncHandler(async (req, res) => {
  const product = await productService.getProductById(req.params.id);
  ApiResponse.success(res, product);
});

// POST /api/v1/products  [Admin]
export const createProduct = asyncHandler(async (req, res) => {
  const product = await productService.createProduct(req.body);
  ApiResponse.created(res, product, 'Product created successfully');
});

// PUT /api/v1/products/:id  [Admin]
export const updateProduct = asyncHandler(async (req, res) => {
  const product = await productService.updateProduct(req.params.id, req.body);
  ApiResponse.success(res, product, 'Product updated');
});

// DELETE /api/v1/products/:id  [Admin]
export const deleteProduct = asyncHandler(async (req, res) => {
  await productService.deleteProduct(req.params.id);
  ApiResponse.success(res, null, 'Product removed');
});

// POST /api/v1/products/:id/reviews
export const createProductReview = asyncHandler(async (req, res) => {
  await productService.addReview(
    req.params.id, req.user._id, req.user.name, req.body
  );
  ApiResponse.created(res, null, 'Review submitted');
});
