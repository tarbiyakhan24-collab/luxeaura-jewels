import api from './axiosConfig';
export const createOrder = (data) => api.post('/orders', data);
export const getOrderById = (id) => api.get(`/orders/${id}`);
export const getMyOrders = () => api.get('/orders/myorders');
export const payOrder = (id, data) => api.put(`/orders/${id}/pay`, data);
