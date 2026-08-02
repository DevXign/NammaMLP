import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  businessId: string | null;
  businessName: string | null;
  setAuth: (businessId: string, businessName: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      businessId: null,
      businessName: null,
      setAuth: (businessId, businessName) => set({ businessId, businessName }),
      logout: () => set({ businessId: null, businessName: null }),
    }),
    {
      name: 'merchant-auth-storage',
    }
  )
);
