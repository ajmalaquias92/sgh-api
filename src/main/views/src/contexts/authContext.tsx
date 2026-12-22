import { useState, type ReactNode } from "react";
import { authService } from "../services/authService";
import type { LoginRequest, UserSession } from "../types/auth";
import { AuthContext } from "./context";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [openedLogin, setOpenedLogin] = useState(false);
  const openLogin = () => setOpenedLogin(true);
  const closeLogin = () => setOpenedLogin(false);

  const [user, setUser] = useState<UserSession | null>(() => {
    const token = authService.getStoredToken();
    return token ? authService.getStoredUser() : null;
  });

  async function signIn(credentials: LoginRequest, remember = true) {
    const response = await authService.login(credentials, remember);
    setUser(response.user);
  }

  function signOut() {
    authService.logout();
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        signIn,
        signOut,
        openedLogin,
        openLogin,
        closeLogin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
