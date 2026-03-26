const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

async function parseResponse(response) {
  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await response.json() : await response.text();

  if (!response.ok) {
    const message = (data && (data.error || data.message)) || `Error HTTP ${response.status}`;
    throw new ApiError(response.status, message);
  }

  return data;
}

export async function request(path, { method = 'GET', token, data, isMultipart = false } = {}) {
  const headers = {};

  if (token) headers.Authorization = `Bearer ${token}`;
  if (data && !isMultipart) headers['Content-Type'] = 'application/json';

  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: data ? (isMultipart ? data : JSON.stringify(data)) : undefined
  });

  return parseResponse(response);
}

export { API_BASE };
