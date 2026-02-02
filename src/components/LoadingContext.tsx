"use client";

import { createContext, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "microbase-loaded";

type LoadingContextType = {
  contentVisible: boolean;
  setContentVisible: (v: boolean) => void;
  isFirstLoad: boolean;
};

const LoadingContext = createContext<LoadingContextType | null>(null);

export function useLoading() {
  const ctx = useContext(LoadingContext);
  if (!ctx) throw new Error("useLoading must be used within LoadingProvider");
  return ctx;
}

export function LoadingProvider({ children }: { children: React.ReactNode }) {
  const [contentVisible, setContentVisible] = useState(false);
  const [isFirstLoad, setIsFirstLoad] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(STORAGE_KEY)) {
      setContentVisible(true);
    } else {
      setIsFirstLoad(true);
    }
  }, []);

  return (
    <LoadingContext.Provider
      value={{ contentVisible, setContentVisible, isFirstLoad }}
    >
      {children}
    </LoadingContext.Provider>
  );
}
