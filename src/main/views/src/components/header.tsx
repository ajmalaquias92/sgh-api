import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/images/logo.png";
import {
  Home,
  LogIn,
  LogOut,
  Menu,
  X,
  Info,
  Building2,
  User,
  UsersRound,
  Briefcase,
  Stethoscope,
} from "lucide-react";
import { useAuthModal } from "../services/useAuthModal";
import "../assets/css/header.css";

function Header() {
  const [openedMenu, setOpenedMenu] = useState(false);
  const { openLogin, isAuthenticated, user, logout } = useAuthModal();
  const navigate = useNavigate();

  const handleOpenLogin = (e: React.MouseEvent) => {
    e.preventDefault();
    setOpenedMenu(false);
    openLogin();
  };

  const handleLogout = async (e: React.MouseEvent) => {
    e.preventDefault();
    setOpenedMenu(false);
    await logout();
    navigate("/", { replace: true });
  };

  return (
    <header className="flex items-center justify-between bg-linear-[90deg,#fff_0%,#022672_100%] py-3 px-6 text-slate-50 main-header">
      <img
        src={logo}
        alt="Hospital Municipal do Lucapa"
        className="w-36 sm:w-50"
      />
      <button
        onClick={() => setOpenedMenu(true)}
        className="md:hidden p-2 text-slate-50 hover:bg-slate-100 hover:text-[#022672] transition-all duration-300 ease-in-out rounded-lg cursor-pointer"
        aria-label="Abrir menu"
      >
        <Menu className="size-6" />
      </button>

      {/* NAVEGAÇÃO DESKTOP */}
      <nav className="hidden md:block main-header-navigation">
        <ul className="flex items-center gap-5 list-none main-header-navigation__menu">
          <li>
            <a href="#" className="flex items-center gap-1.5">
              <Home className="size-4" strokeWidth={2.75} /> Início
            </a>
          </li>
          <li>
            <a href="#" className="flex items-center gap-1.5">
              <Building2 className="size-4" /> Corpo Directivo
            </a>
          </li>

          {isAuthenticated && (
            <>
              <li>
                <a href="#" className="flex items-center gap-1.5">
                  <Briefcase className="size-4" />
                  Administração
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-1.5">
                  <Stethoscope className="size-4" />
                  Serviços Clínicos
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-1.5">
                  <UsersRound className="size-4" />
                  Recursos Humanos
                </a>
              </li>
            </>
          )}

          <li>
            <a href="#" className="flex items-center gap-1.5">
              <Info className="size-4" strokeWidth={2.75} /> Sobre
            </a>
          </li>

          {!isAuthenticated ? (
            <li>
              <a
                href="#"
                onClick={handleOpenLogin}
                className="flex items-center gap-1.5 text-[#022672] font-bold uppercase btn-entrar"
              >
                <LogIn className="size-4" strokeWidth={2.75} />
                Entrar
              </a>
            </li>
          ) : (
            <>
              {user && (
                <li className="flex items-center gap-1.5 border-l border-white/30 pl-4 font-semibold text-sm text-white">
                  <User className="size-4" strokeWidth={2.5} />
                  <span>Olá {user.name}</span>
                </li>
              )}
              <li>
                <a
                  href="#"
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 uppercase font-bold btn-sair"
                >
                  <LogOut className="size-4" strokeWidth={2.75} />
                  Sair
                </a>
              </li>
            </>
          )}
        </ul>
      </nav>

      {/* OVERLAY MOBILE */}
      <div
        onClick={() => setOpenedMenu(false)}
        className={`fixed inset-0 z-40 bg-[#022672]/50 backdrop-blur-sm transition-opacity duration-300 ease-in-out md:hidden ${
          openedMenu
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* MENU LATERAL MOBILE */}
      <aside
        className={`flex flex-col fixed top-0 right-0 z-50 h-full w-74 bg-[#022672] p-6 shadow-xl transition-transform duration-300 ease-in-out md:hidden ${
          openedMenu ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex-1">
          <div className="flex items-center justify-between border-b border-white/20 pb-4 mb-6">
            <span className="font-bold text-white">Menu</span>
            <button
              onClick={() => setOpenedMenu(false)}
              className="p-1.5 text-slate-50 hover:bg-slate-50 hover:text-[#022672] transition-all duration-300 ease-in-out rounded-lg cursor-pointer"
              aria-label="Fechar menu"
            >
              <X className="size-6" />
            </button>
          </div>

          <ul className="flex flex-col gap-1 list-none overflow-y-auto">
            <li>
              <a
                href="#"
                onClick={() => setOpenedMenu(false)}
                className="flex items-center gap-2 py-2 px-2 rounded-lg text-slate-50 hover:bg-slate-50 hover:text-[#022672] transition-all ease-in-out duration-300"
              >
                <Home className="size-4" strokeWidth={2.75} />
                Início
              </a>
            </li>
            <li>
              <a
                href="#"
                onClick={() => setOpenedMenu(false)}
                className="flex items-center gap-2 py-2 px-2 rounded-lg text-slate-50 hover:bg-slate-50 hover:text-[#022672] transition-all ease-in-out duration-300"
              >
                <Building2 className="size-4" />
                Corpo Directivo
              </a>
            </li>

            {isAuthenticated && (
              <>
                <li>
                  <a
                    href="#"
                    onClick={() => setOpenedMenu(false)}
                    className="flex items-center gap-2 py-2 px-2 rounded-lg text-slate-50 hover:bg-slate-50 hover:text-[#022672] transition-all ease-in-out duration-300"
                  >
                    <Briefcase className="size-4" />
                    Administração
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    onClick={() => setOpenedMenu(false)}
                    className="flex items-center gap-2 py-2 px-2 rounded-lg text-slate-50 hover:bg-slate-50 hover:text-[#022672] transition-all ease-in-out duration-300"
                  >
                    <Stethoscope className="size-4" />
                    Serviços Clínicos
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    onClick={() => setOpenedMenu(false)}
                    className="flex items-center gap-2 py-2 px-2 rounded-lg text-slate-50 hover:bg-slate-50 hover:text-[#022672] transition-all ease-in-out duration-300"
                  >
                    <UsersRound className="size-4" />
                    Recursos Humanos
                  </a>
                </li>
              </>
            )}

            <li>
              <a
                href="#"
                onClick={() => setOpenedMenu(false)}
                className="flex items-center gap-2 py-2 px-2 rounded-lg text-slate-50 hover:bg-slate-50 hover:text-[#022672] transition-all ease-in-out duration-300"
              >
                <Info className="size-4" strokeWidth={2.75} />
                Sobre
              </a>
            </li>
          </ul>
        </div>
        {isAuthenticated && user && (
          <div className="flex items-center justify-center gap-2 mb-4 pb-3 text-sm font-semibold text-white">
            <User className="size-4" strokeWidth={2.5} />
            <span>{user.name}</span>
          </div>
        )}
        <div className="cta">
          <ul className="flex flex-col gap-4 list-none">
            {!isAuthenticated ? (
              <li>
                <a
                  href="#"
                  onClick={handleOpenLogin}
                  className="flex items-center justify-center gap-2 py-2 px-4 w-full text-[#022672] font-bold rounded-lg uppercase btn-entrar"
                >
                  <LogIn className="size-4" strokeWidth={2.75} />
                  Entrar
                </a>
              </li>
            ) : (
              <li>
                <a
                  href="#"
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-2 py-2 px-4 w-full uppercase font-bold text-slate-50 rounded-lg btn-sair"
                >
                  <LogOut className="size-4" strokeWidth={2.75} />
                  Sair
                </a>
              </li>
            )}
          </ul>
        </div>
      </aside>
    </header>
  );
}

export default Header;
