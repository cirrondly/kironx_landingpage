"use client";

import { create } from "zustand";

type State = {
  accountHandle?: string;
  hasActiveLicense: boolean;
  licenseTier?: string;
  subscriptionStatus?: string;
  setAccountHandle: (handle?: string) => void;
  setLicenseInfo: (info: { 
    hasActiveLicense: boolean; 
    licenseTier?: string; 
    subscriptionStatus?: string;
  }) => void;
};

export const useAccountStore = create<State>((set) => ({
  accountHandle:
    typeof window !== "undefined"
      ? window.localStorage.getItem("account_handle") || undefined
      : undefined,
  hasActiveLicense: false,
  licenseTier: undefined,
  subscriptionStatus: undefined,
  setAccountHandle: (handle?: string) => {
    if (typeof window !== "undefined") {
      if (handle) {
        window.localStorage.setItem("account_handle", handle);
      } else {
        window.localStorage.removeItem("account_handle");
      }
    }
    set({ accountHandle: handle });
  },
  setLicenseInfo: (info) => {
    set({ 
      hasActiveLicense: info.hasActiveLicense,
      licenseTier: info.licenseTier,
      subscriptionStatus: info.subscriptionStatus,
    });
  },
}));

