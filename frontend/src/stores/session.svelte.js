function decodeJwt(token) {
  if (!token) return null;
  const payload = token.split('.')[1];
  if (!payload) return null;
  try {
    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(base64));
  } catch {
    return null;
  }
}

function readStoredToken() {
  try {
    if (typeof localStorage === 'undefined') return '';
    return localStorage.getItem('tienda_token') || '';
  } catch {
    return '';
  }
}

const session = $state({
  token: readStoredToken()
});

export function currentUser() {
  return decodeJwt(session.token);
}

export function isAuthenticated() {
  return Boolean(session.token && currentUser());
}

export function isAdmin() {
  return currentUser()?.role === 'admin';
}

export function setToken(token) {
  session.token = token;
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem('tienda_token', token);
  } catch {
    // Ignore storage errors
  }
}

export function logout() {
  session.token = '';
  try {
    if (typeof localStorage !== 'undefined') localStorage.removeItem('tienda_token');
  } catch {
    // Ignore storage errors
  }
}

export function getToken() {
  return session.token;
}
