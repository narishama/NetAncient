import { create } from "zustand";
export const useAuthStore = create((set) => ({
  token: null,
  usuario: null,
  iniciar: (token, usuario) =>
    set({
      token,
      usuario,
    }),
  salir: () => set({ token: null, usuario: null }),
}));
