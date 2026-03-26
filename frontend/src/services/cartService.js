import { request } from './http';

export const cartService = {
  get: (token) => request('/cart', { token }),
  add: (productId, token) => request('/cart/add', { method: 'POST', token, data: { productId } }),
  remove: (productId, token) => request(`/cart/${productId}`, { method: 'DELETE', token })
};
