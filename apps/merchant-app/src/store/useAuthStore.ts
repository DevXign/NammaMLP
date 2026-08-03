import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  businessId: string | null;
  businessName: string | null;
  isRinging: boolean;
  setAuth: (businessId: string, businessName: string) => void;
  logout: () => void;
  setIsRinging: (isRinging: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      businessId: null,
      businessName: null,
      isRinging: false,
      setAuth: (businessId, businessName) => set({ businessId, businessName }),
      logout: () => set({ businessId: null, businessName: null, isRinging: false }),
      setIsRinging: (isRinging) => set({ isRinging }),
    }),
    {
      name: 'merchant-auth-storage',
      partialize: (state) => ({ businessId: state.businessId, businessName: state.businessName }), // Don't persist isRinging
    }
  )
);
