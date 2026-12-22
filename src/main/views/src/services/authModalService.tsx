import { useState, type ReactNode } from "react";
import { AuthModalContext } from "./useAuthModal";
import { getToken, getUser, logoutRequest, type AuthUser } from "./authService";

export function AuthModalProvider({ children }: { children: ReactNode }) {
  const [openedLogin, setOpenedLogin] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(() => getUser());
  // Inicia como true se já houver um token guardado
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() =>
    Boolean(getToken()),
  );

  const openLogin = () => {
    if (!isAuthenticated && !getToken()) {
      setOpenedLogin(true);
    }
  };

  const closeLogin = () => setOpenedLogin(false);

  const login = () => {
    setUser(getUser());
    setIsAuthenticated(true);
    setOpenedLogin(false);
  };

  const logout = async () => {
    await logoutRequest();
    setIsAuthenticated(false);
    setOpenedLogin(false);
  };

  return (
    <AuthModalContext.Provider
      value={{
        openedLogin,
        openLogin,
        closeLogin,
        isAuthenticated,
        user,
        login,
        logout,
      }}
    >
      {children}
    </AuthModalContext.Provider>
  );
}
