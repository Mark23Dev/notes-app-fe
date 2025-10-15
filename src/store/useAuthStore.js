import { create } from "zustand";
import api from "../api/axios";

const useAuthStore = create((set) => ({
  user: null,
  loading: false,
  error: null,

  // Fetch current user
  fetchUser: async () => {
    try {
      set({ loading: true, error: null });
      const { data } = await api.get("/auth/me");
      set({ user: data.user, loading: false });
    } catch {
      set({ user: null, loading: false });
    }
  },

  // Login
  login: async (credentials) => {
    try {
      set({ loading: true, error: null });
      await api.post("/auth/login", credentials); // sets JWT cookie
      const { data } = await api.get("/auth/user");
      set({ user: data.user, loading: false });
    } catch (error) {
      set({ error: error.response?.data?.message || "Login failed", loading: false });
    }
  },

  // Register (no auto-login)
  register: async (formData) => {
    try {
      set({ loading: true, error: null });
      await api.post("/auth/register", formData);
      set({ loading: false }); // stop loading, no user fetch
    } catch (error) {
      set({ error: error.response?.data?.message || "Registration failed", loading: false });
    }
  },

  // Logout
  logout: async () => {
    try {
      await api.post("/auth/logout");
      set({ user: null });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  },
}));

export default useAuthStore;
