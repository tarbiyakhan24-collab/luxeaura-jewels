import api from './axiosConfig';
export const getProducts = (params) => api.get('/products', { params });
export const getProductById = (id) => api.get(`/products/${id}`);
export const getFeaturedProducts = () => api.get('/products/featured');
export const createReview = (id, data) => api.post(`/products/${id}/reviews`, data);
