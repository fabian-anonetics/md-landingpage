"use client";

import { createContext, useContext } from "react";

export const BootContext = createContext({ ready: true });

export function useBoot() {
  return useContext(BootContext);
}
