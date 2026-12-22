import { createContext, useContext } from "react";
import type { LoginRequest, UserSession } from "../types/auth";

export interface AuthContextData {
  user: UserSession | null;
  isAuthenticated: boolean;
  openedLogin: boolen;
  signIn: (credentials: LoginRequest, remember?: boolean) => Promise<void>;
  signOut: () => void;
  openLogin: () => void;
  closeLogin: () => void;
}

export const AuthContext = createContext<AuthContextData>(
  {} as AuthContextData,
);

export function useAuth(): AuthContextData {
  return useContext(AuthContext);
}
