/**
 * License State Store
 * 
 * Centralized license state management using Zustand.
 * This is the single source of truth for license state in the app.
 */

import { create } from 'zustand';

export interface LicenseState {
  // Loading state
  isLoadingLicense: boolean;
  
  // License data
  hasActiveLicense: boolean;
  licenseTier: string | null;
  licenseKey: string | null;
  hasActiveSubscription: boolean;
  expiresAt: string | null;
  
  // Subscription details
  subscription: {
    status: string;
    currentPeriodEnd: string | null;
    cancelAtPeriodEnd: boolean;
    planInterval: string;
    isFounder: boolean;
  } | null;
  
  // Error state
  error: string | null;
  
  // Actions
  setLicense: (data: Partial<LicenseState>) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

const initialState = {
  isLoadingLicense: true,
  hasActiveLicense: false,
  licenseTier: null,
  licenseKey: null,
  hasActiveSubscription: false,
  expiresAt: null,
  subscription: null,
  error: null,
};

export const useLicenseStore = create<LicenseState>((set) => ({
  ...initialState,
  
  setLicense: (data) => set((state) => ({
    ...state,
    ...data,
    isLoadingLicense: false,
  })),
  
  setLoading: (loading) => set({ isLoadingLicense: loading }),
  
  setError: (error) => set({ error, isLoadingLicense: false }),
  
  reset: () => set(initialState),
}));
