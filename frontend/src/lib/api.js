import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  withCredentials: true,
});

// Attach token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auto-refresh on 401
api.interceptors.response.use(
  (res) => res,
  async (err) => {
    const original = err.config;
    if (err.response?.status === 401 && !original._retry) {
      original._retry = true;
      try {
        const refresh = localStorage.getItem("refreshToken");
        const { data } = await axios.post("/api/auth/refresh", { refreshToken: refresh });
        localStorage.setItem("accessToken", data.data.accessToken);
        localStorage.setItem("refreshToken", data.data.refreshToken);
        original.headers.Authorization = `Bearer ${data.data.accessToken}`;
        return api(original);
      } catch {
        localStorage.clear();
        window.location.href = "/login";
      }
    }
    return Promise.reject(err);
  }
);

export default api;

// Convenience exports
export const authAPI = {
  register: (d) => api.post("/auth/register", d),
  login:    (d) => api.post("/auth/login", d),
  logout:   ()  => api.post("/auth/logout"),
  me:       ()  => api.get("/auth/me"),
};

export const servicesAPI = {
  getAll: (params) => api.get("/services", { params }),
  getOne: (id)     => api.get(`/services/${id}`),
};

export const productsAPI = {
  getAll: (params) => api.get("/products", { params }),
  getOne: (id)     => api.get(`/products/${id}`),
};

export const bookingsAPI = {
  create:          (d)      => api.post("/bookings", d),
  getMy:           ()       => api.get("/bookings/my"),
  getAvailability: (params) => api.get("/bookings/availability", { params }),
  cancel:          (id)     => api.put(`/bookings/${id}/cancel`),
};

export const paymentsAPI = {
  initiate: (d)  => api.post("/payments/initiate", d),
  get:      (id) => api.get(`/payments/${id}`),
};

export const reviewsAPI = {
  getAll: (params) => api.get("/reviews", { params }),
  create: (d)      => api.post("/reviews", d),
  remove: (id)     => api.delete(`/reviews/${id}`),
};

export const cartAPI = {
  get:        ()         => api.get("/cart"),
  add:        (d)        => api.post("/cart", d),
  update:     (id, d)    => api.put(`/cart/${id}`, d),
  remove:     (id)       => api.delete(`/cart/${id}`),
};

export const stylistsAPI = {
  getAll:          ()       => api.get("/stylists"),
  getAvailability: (id, p)  => api.get(`/stylists/${id}/availability`, { params: p }),
};
