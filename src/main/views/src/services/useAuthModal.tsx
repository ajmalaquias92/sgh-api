import { createContext, useContext } from "react";
import type { AuthUser } from "./authService";

export interface AuthModalContextType {
  openedLogin: boolean;
  openLogin: () => void;
  closeLogin: () => void;
  isAuthenticated: boolean;
  user: AuthUser | null;
  login: () => void;
  logout: () => Promise<void> | void;
}

export const AuthModalContext = createContext<AuthModalContextType>(
  {} as AuthModalContextType,
);

export function useAuthModal() {
  const context = useContext(AuthModalContext);
  if (!context) {
    throw new Error("useAuthModal deve ser usado dentro de AuthModalProvider");
  }
  return context;
}
