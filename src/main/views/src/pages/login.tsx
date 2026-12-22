import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogIn, User, Key, X, Check, Info } from "lucide-react";
import Brand from "../assets/images/brand.png";
import { useAuthModal } from "../services/useAuthModal";
import { loginRequest } from "../services/authService";

interface FieldErrors {
  username?: string;
  password?: string;
  general?: string;
}

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [shakeKey, setShakeKey] = useState(0);
  const [loading, setLoading] = useState(false);

  const { openedLogin, closeLogin, login } = useAuthModal();
  const navigate = useNavigate();

  const handleClose = () => {
    if (loading) {
      return;
    }
    setErrors({});
    closeLogin();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const trimmedUser = username.trim();
    const isUserEmpty = !trimmedUser;
    const isPassEmpty = !password;

    // Validação local antes de chamar a API
    if (isUserEmpty && isPassEmpty) {
      setErrors({
        username: "Usuário incorreto",
        password: "Senha incorreta",
        general: "Credenciais inválidas",
      });
      setShakeKey((prev) => prev + 1);
      return;
    }

    if (isUserEmpty) {
      setErrors({ username: "Usuário incorreto" });
      setShakeKey((prev) => prev + 1);
      return;
    }

    if (isPassEmpty) {
      setErrors({ password: "Senha incorreta" });
      setShakeKey((prev) => prev + 1);
      return;
    }

    setLoading(true);

    try {
      await loginRequest(trimmedUser, password, remember);
      setUsername("");
      setPassword("");
      setErrors({});
      login();
      navigate("/home");
    } catch (err) {
      const apiErr = err as Error & { field?: string };

      if (apiErr.field === "username") {
        setErrors({ username: apiErr.message || "Usuário incorreto" });
      } else if (apiErr.field === "password") {
        setErrors({ password: apiErr.message || "Senha incorreta" });
      } else {
        setErrors({
          username: "Usuário incorreto",
          password: "Senha incorreta",
          general: "Credenciais inválidas",
        });
      }
      setShakeKey((prev) => prev + 1);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-500 ease-out ${
        openedLogin
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}
    >
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
      />

      <div
        className={`relative z-10 rounded-lg w-95 pb-9 bg-black/85 shadow-2xl transition-all duration-500 ease-out ${
          openedLogin
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-90 translate-y-6"
        }`}
      >
        <button
          type="button"
          onClick={handleClose}
          className="absolute right-3 top-3 flex items-center justify-center text-white size-9 p-1 hover:bg-[#f00]/50 hover:rotate-90 transition-all duration-300 ease-in-out rounded-full cursor-pointer"
          aria-label="Fechar login"
        >
          <X className="size-6" />
        </button>

        <div className="flex flex-col items-center justify-center text-slate-50">
          <img
            src={Brand}
            alt="Hospital Municipal do Lucapa"
            className="w-16 mt-8"
          />
          <p>República de Angola</p>
          <p>Administração Municipal do Lucapa</p>
          <p className="font-bold uppercase">Hospital Municipal</p>
          <h1 className="py-4 uppercase text-2xl font-bold tracking-wider">
            Bem-vindo
          </h1>
        </div>

        <form onSubmit={handleSubmit} noValidate className="px-8 text-slate-50">
          <fieldset className="border-none" disabled={loading}>
            <legend className="font-bold text-sm mb-4">
              Entre com as tuas credenciais para continuar...
            </legend>

            {/* CAMPO USUÁRIO */}
            <div className="mb-4">
              <div
                key={`username-${shakeKey}`}
                className={`flex flex-col relative border-b transition-colors duration-300 ${
                  errors.username
                    ? "border-red-500 animate-shake"
                    : "border-slate-50 focus-within:border-blue-400"
                }`}
              >
                <label htmlFor="username" className="font-bold">
                  Usuário
                </label>
                <input
                  type="text"
                  id="username"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    if (errors.username || errors.general) {
                      setErrors((prev) => ({
                        ...prev,
                        username: undefined,
                        general: undefined,
                      }));
                    }
                  }}
                  className="outline-none pb-1 pl-2 pr-8 focus:pl-4 transition-all duration-300 ease-in-out bg-transparent"
                />
                <User
                  className={`absolute right-1 bottom-1 transition-colors duration-300 ${
                    errors.username ? "text-red-500" : ""
                  }`}
                />
              </div>
              {errors.username && (
                <p className="flex items-center gap-1 mt-1 text-xs text-red-500">
                  <Info className="size-3" /> {errors.username}
                </p>
              )}
            </div>

            {/* CAMPO SENHA */}
            <div className="mb-4">
              <div
                key={`password-${shakeKey}`}
                className={`flex flex-col relative border-b transition-colors duration-300 ${
                  errors.password
                    ? "border-red-500 animate-shake"
                    : "border-slate-50 focus-within:border-blue-400"
                }`}
              >
                <label htmlFor="password" className="font-bold">
                  Senha
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password || errors.general) {
                      setErrors((prev) => ({
                        ...prev,
                        password: undefined,
                        general: undefined,
                      }));
                    }
                  }}
                  className="outline-none pb-1 pl-2 pr-8 focus:pl-4 transition-all duration-300 ease-in-out bg-transparent"
                />
                <Key
                  className={`absolute right-1 bottom-1 transition-colors duration-300 ${
                    errors.password ? "text-red-500" : ""
                  }`}
                />
              </div>
              {errors.password && (
                <p className="flex items-center gap-1 mt-1 text-xs text-red-500">
                  <Info className="size-3" />
                  {errors.password}
                </p>
              )}
            </div>

            <div className="flex justify-between mb-8">
              <div className="flex items-center">
                <label
                  htmlFor="remember"
                  className="flex items-center gap-2 font-bold cursor-pointer select-none"
                >
                  <div className="relative flex items-center justify-center">
                    <input
                      type="checkbox"
                      id="remember"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="peer appearance-none size-4 rounded-sm border border-slate-400 bg-transparent checked:bg-[#022672] checked:border-[#022672] transition-colors cursor-pointer"
                    />
                    <Check
                      className="pointer-events-none absolute size-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity"
                      strokeWidth={3.5}
                    />
                  </div>
                  Lembra-me
                </label>
              </div>
              <a
                href="#"
                className="hover:text-slate-300 transition-colors duration-300 ease-in-out font-bold"
              >
                Recuperar a senha
              </a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 p-3 mb-1 rounded-lg uppercase font-bold bg-[#022672] hover:bg-[#033296] hover:ring-3 hover:ring-[#1e40af85] disabled:opacity-50 transition-all duration-300 ease-in-out w-full cursor-pointer tracking-widest"
            >
              <LogIn className="size-4" strokeWidth={2.75} />
              {loading ? "A entrar..." : "Entrar"}
            </button>
          </fieldset>

          {errors.general && (
            <div className="mt-5 text-xs text-red-500 text-center transition-all ease-in-out duration-300">
              {errors.general}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default Login;
