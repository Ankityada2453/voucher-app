import { create } from "zustand";

export const useVoucherStore = create((set) => ({
  vouchers: [],

  addVoucher: (data) =>
    set((state) => ({
      vouchers: [...state.vouchers, { ...data, id: Date.now() }],
    })),

  deleteVoucher: (id) =>
    set((state) => ({
      vouchers: state.vouchers.filter((v) => v.id !== id),
    })),

  updateVoucher: (id, updatedData) =>
    set((state) => ({
      vouchers: state.vouchers.map((v) =>
        v.id === id ? { ...v, ...updatedData } : v
      ),
    })),
}));