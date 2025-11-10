const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

function authHeaders() {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function httpGet(path) {
  const res = await fetch(`${API_BASE_URL}${path}`, { headers: { ...authHeaders() } });
  if (!res.ok) throw new Error(`GET ${path} failed: ${res.status}`);
  return res.json();
}

async function httpJson(method, path, body) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(body ?? {}),
  });
  if (!res.ok) throw new Error(`${method} ${path} failed: ${res.status}`);
  return res.json();
}

class Entity {
  constructor(namePlural) {
    this.base = `/${namePlural}`;
  }
  list(sort = '') {
    const q = sort ? `?sort=${encodeURIComponent(sort)}` : '';
    return httpGet(`${this.base}${q}`);
  }
  get(id) {
    return httpGet(`${this.base}/${id}`);
  }
  create(data) {
    return httpJson('POST', this.base, data);
  }
  update(id, data) {
    return httpJson('PUT', `${this.base}/${id}`, data);
  }
  delete(id) {
    return httpJson('DELETE', `${this.base}/${id}`);
  }
}

export const api = {
  entities: {
    // plural
    Bookings: new Entity('bookings'),
    Rooms: new Entity('rooms'),
    Customers: new Entity('customers'),
    Staff: new Entity('staff'),
    Inventory: new Entity('inventory'),
    Payments: new Entity('payments'),
    Feedback: new Entity('feedback'),
    // singular aliases for backward compatibility with existing pages
    Booking: new Entity('bookings'),
    Room: new Entity('rooms'),
    Customer: new Entity('customers'),
    StaffMember: new Entity('staff'),
    InventoryItem: new Entity('inventory'),
    Payment: new Entity('payments'),
    FeedbackItem: new Entity('feedback'),
  },
  auth: {
    login: (email, password) => httpJson('POST', '/auth/login', { email, password }),
    signup: (payload) => httpJson('POST', '/auth/signup', payload),
    me: () => httpGet('/auth/me'),
  },
  get,
};

function get(path) {
  return httpGet(path);
}
