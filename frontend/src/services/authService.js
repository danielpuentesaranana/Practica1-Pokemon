import { request } from './http';

export const authService = {
  login: (payload) => request('/login', { method: 'POST', data: payload }),
  register: (payload) => request('/register', { method: 'POST', data: payload })
};
