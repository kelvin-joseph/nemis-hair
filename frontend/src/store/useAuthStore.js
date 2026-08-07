import { create } from "zustand";
import { authAPI } from "../lib/api";

const useAuthStore = create((set) => ({
  user: null,
  isLoading: true,

  init: async () => {
    const token = localStorage.getItem("accessToken");
    if (!token) { set({ isLoading: false }); return; }
    try {
      const { data } = await authAPI.me();
      set({ user: data.data, isLoading: false });
    } catch {
      set({ user: null, isLoading: false });
    }
  },

  login: async (email, password) => {
    const { data } = await authAPI.login({ email, password });
    localStorage.setItem("accessToken",  data.data.accessToken);
    localStorage.setItem("refreshToken", data.data.refreshToken);
    set({ user: data.data.user });
    return data.data.user;
  },

  logout: async () => {
    try { await authAPI.logout(); } catch {}
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    set({ user: null });
  },

  register: async (payload) => {
    const { data } = await authAPI.register(payload);
    localStorage.setItem("accessToken",  data.data.accessToken);
    localStorage.setItem("refreshToken", data.data.refreshToken);
    set({ user: data.data.user });
    return data.data.user;
  },
}));

export default useAuthStore;
