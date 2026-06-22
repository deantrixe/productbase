"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useState,
} from "react";
import { CaseFlow } from "./CaseFlow";

interface CaseFlowContextValue {
  openFlow: () => void;
}

const CaseFlowContext = createContext<CaseFlowContextValue | null>(null);

export function useCaseFlow() {
  const ctx = useContext(CaseFlowContext);
  if (!ctx) {
    throw new Error("useCaseFlow must be used within CaseFlowProvider");
  }
  return ctx;
}

export function CaseFlowProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  const openFlow = useCallback(() => setOpen(true), []);
  const closeFlow = useCallback(() => setOpen(false), []);

  return (
    <CaseFlowContext.Provider value={{ openFlow }}>
      {children}
      <CaseFlow open={open} onClose={closeFlow} />
    </CaseFlowContext.Provider>
  );
}
