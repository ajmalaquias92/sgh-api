import "./assets/css/app.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/header";
import Footer from "./components/footer";
import Index from "./pages/index";
import Home from "./pages/home";
import Login from "./pages/login";
import mainBg from "./assets/images/main-bg.jpg";
import { AuthModalProvider } from "./services/authModalService.tsx";
import { useAuthModal } from "./services/useAuthModal";

// Verifica se há sessão ativa (pelo contexto ou token armazenado)
function useIsAuthenticated() {
  const { isAuthenticated } = useAuthModal(); // Ajuste para o nome da propriedade no seu contexto (ex: isLoggedIn)
  const hasToken = Boolean(
    localStorage.getItem("jwt_token") || sessionStorage.getItem("jwt_token"),
  );
  return isAuthenticated || hasToken;
}

// Bloqueia /login e / enquanto estiver logado
function PublicOnlyRoute({ children }: { children: React.ReactNode }) {
  const authenticated = useIsAuthenticated();
  return authenticated ? <Navigate to="/home" replace /> : <>{children}</>;
}

// Bloqueia /dashboard se NÃO estiver logado
function PrivateRoute({ children }: { children: React.ReactNode }) {
  const authenticated = useIsAuthenticated();
  return authenticated ? <>{children}</> : <Navigate to="/" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <AuthModalProvider>
        <div className="min-h-screen flex flex-col">
          <Header />

          <div
            style={{ backgroundImage: `url(${mainBg})` }}
            className="relative flex-1 flex flex-col bg-cover bg-center bg-no-repeat after:content-[''] after:absolute after:inset-0 after:z-0 after:bg-[#022672]/40 after:pointer-events-none"
          >
            <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-6">
              <Routes>
                {/* Se já estiver logado, redireciona para /dashboard */}
                <Route
                  path="/"
                  element={
                    <PublicOnlyRoute>
                      <Index />
                    </PublicOnlyRoute>
                  }
                />

                {/* Caso alguém digite /login na barra de endereço */}
                <Route
                  path="/login"
                  element={
                    <PublicOnlyRoute>
                      <Index />
                    </PublicOnlyRoute>
                  }
                />

                {/* Só acessa se estiver logado */}
                <Route
                  path="/home"
                  element={
                    <PrivateRoute>
                      <Home />
                    </PrivateRoute>
                  }
                />

                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>

            <Footer />
          </div>
        </div>

        {/* O modal de Login só é montado se NÃO estiver autenticado */}
        <PublicOnlyRoute>
          <Login />
        </PublicOnlyRoute>
      </AuthModalProvider>
    </BrowserRouter>
  );
}

export default App;
