import Logo from "../assets/images/brand.png";
import { useAuthModal } from "../services/useAuthModal";
import { LogIn } from "lucide-react";

function Index() {
  const { openLogin } = useAuthModal();

  return (
    <div className="relative overflow-hidden rounded-lg p-[2.5px] w-full max-w-150 shadow-2xl">
      {/* 1. Gradiente giratório (FECHADO SOZINHO, sem nada dentro dele) */}
      <div
        className="absolute inset-[-150%] animate-border-spin"
        style={{
          background:
            "conic-gradient(from 0deg, #CC092F, #FFCB00, #008751, #022672, #FFCB00, #CC092F)",
        }}
      />

      {/* 2. Conteúdo do card (IRMÃO do gradiente, dá altura ao container e não gira) */}
      <div className="relative z-10 flex flex-col items-center justify-center bg-black backdrop-blur-[5px] rounded-md text-white w-full py-8 px-4">
        <img src={Logo} alt="República de Angola" className="w-16" />
        <p>República de Angola</p>
        <p>Administração Municipal do Lucapa</p>
        <p className="font-bold uppercase text-3xl mt-8 mb-4 text-center">
          Hospital Municipal do Lucapa
        </p>
        <div className="flex gap-5 w-full my-5 justify-center">
          <button
            type="button"
            onClick={openLogin}
            className="flex justify-center items-center gap-2 bg-[#022672] hover:bg-[#033296] hover:ring-3 hover:ring-[#1e40af85] transition-all duration-300 ease-in-out w-[30%] min-w-35 rounded-lg p-2 uppercase font-bold tracking-widest cursor-pointer"
          >
            <LogIn className="size-5" strokeWidth={2.75} />
            Entrar
          </button>
        </div>
      </div>
    </div>
  );
}

export default Index;
