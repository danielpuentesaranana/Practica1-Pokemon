import { request } from './http';

export const productService = {
  getAll: (name) => request(`/productos${name ? `?name=${encodeURIComponent(name)}` : ''}`),
  create: (payload, token) => {
    const data = new FormData();
    data.append('nombre', payload.nombre);
    data.append('precio', String(payload.precio));
    if (payload.imagen) data.append('imagen', payload.imagen);
    return request('/productos', { method: 'POST', token, data, isMultipart: true });
  },
  update: (id, payload, token) => request(`/productos/${id}`, { method: 'PUT', token, data: payload }),
  remove: (id, token) => request(`/productos/${id}`, { method: 'DELETE', token })
};
