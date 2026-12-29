import { createContext, useContext } from "react";

export const LPContext = createContext({ lps: [], loading: true });
export function useLPs() {
  return useContext(LPContext);
}
