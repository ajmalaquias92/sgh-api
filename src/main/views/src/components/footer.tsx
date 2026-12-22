import Icon from "/icon.png";
import { Phone, MapPin } from "lucide-react";

function Footer() {
  return (
    <footer className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-1.5 md:gap-2 p-3 sm:p-4 min-h-17.5 bg-black/70 text-white text-[11px] sm:text-sm text-center">
      {/* Linha 1 no mobile: Ícone + Nome do Hospital */}
      <div className="flex items-center gap-2">
        <img
          src={Icon}
          alt="Hospital Municipal do Lucapa"
          className="w-6 sm:w-8 shrink-0"
        />
        <p>
          Hospital Municipal do Lucapa &copy; 2027
          <span className="hidden md:inline ml-2">|</span>
        </p>
      </div>

      {/* Linha 2 no mobile: Endereço e Telefone */}
      <address className="not-italic flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
        <p className="flex items-center gap-1">
          <MapPin className="size-3.5 sm:size-4 shrink-0" />
          Rua da Igreja Católica, Bairro 11 de Novembro
          <span className="hidden sm:inline ml-1">|</span>
        </p>
        <p className="flex items-center gap-1 whitespace-nowrap">
          <Phone className="size-3.5 sm:size-4 shrink-0" />
          +244 923 237 671
        </p>
      </address>
    </footer>
  );
}

export default Footer;
