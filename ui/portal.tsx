import { createContext, useContext } from "react";
const PortalContext = createContext<HTMLElement | undefined>(undefined);
export const DestinyPortalProvider = PortalContext.Provider;
export function useDestinyPortal() {
  return useContext(PortalContext);
}
