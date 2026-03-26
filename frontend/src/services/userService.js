import { request } from './http';

export const userService = {
  getAll: (token) => request('/users', { token }),
  create: (payload, token) => request('/users', { method: 'POST', token, data: payload }),
  update: (id, payload, token) => request(`/users/${id}`, { method: 'PUT', token, data: payload }),
  remove: (id, token) => request(`/users/${id}`, { method: 'DELETE', token })
};
