import { create } from "zustand";

export const useAuthStore = create((set) => ({
  user: null,

  login: (username, password) => {
    if (username === "admin" && password === "admin123") {
      set({ user: { role: "admin" } });
      return true;
    }
    if (username === "staff" && password === "staff123") {
      set({ user: { role: "staff" } });
      return true;
    }
    return false;
  },

  logout: () => set({ user: null }),
}));