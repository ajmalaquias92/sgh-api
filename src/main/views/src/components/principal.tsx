import {
  Users,
  UsersRound,
  //   UserSearch,
  Briefcase,
  Stethoscope,
} from "lucide-react";

function Principal() {
  return (
    <div className="w-[90%] bg-black/60 rounded-lg p-3 overflow-auto flex flex-4">
      <div className="w-full ">
        <ul className="grid grid-cols-4 justify-evenly gap-3">
          <li className="bg-[#022672] text-white rounded-lg h-25 flex items-center justify-center hover:bg-[#0034a3] transition-all duration-300">
            <a
              href="#"
              className="flex flex-col items-center justify-center text-center w-full h-full active:bg-[#002063] rounded-lg"
            >
              <UsersRound />
              Recursos Humanos
            </a>
          </li>
          <li className="bg-[#022672] text-white rounded-lg h-25 flex items-center justify-center hover:bg-[#0034a3] transition-all duration-300">
            <a
              href="#"
              className="flex flex-col items-center justify-center text-center p-4 gap-1 w-full h-full active:bg-[#002063] rounded-lg"
            >
              <Stethoscope />
              Serviços Clínicos
            </a>
          </li>
          <li className="bg-[#022672] text-white rounded-lg h-25 flex items-center justify-center hover:bg-[#0034a3] transition-all duration-300">
            <a
              href="#"
              className="flex flex-col items-center justify-center p-4 gap-1 w-full h-full active:bg-[#002063] rounded-lg"
            >
              <Briefcase />
              Administração
            </a>
          </li>
          <li className="bg-[#022672] text-white rounded-lg h-25 flex items-center justify-center hover:bg-[#0034a3] transition-all duration-300">
            <a
              href="#"
              className="flex flex-col items-center justify-center p-4 gap-1 w-full h-full active:bg-[#002063] rounded-lg"
            >
              <Users />
              Funcionários
            </a>
          </li>
          <li className="bg-[#022672] text-white rounded-lg h-25 flex items-center justify-center hover:bg-[#0034a3] transition-all duration-300">
            <a
              href="#"
              className="flex flex-col items-center justify-center p-4 gap-1 w-full h-full active:bg-[#002063] rounded-lg"
            >
              <Users />
              Funcionários
            </a>
          </li>
          <li className="bg-[#022672] text-white rounded-lg h-25 flex items-center justify-center hover:bg-[#0034a3] transition-all duration-300">
            <a
              href="#"
              className="flex flex-col items-center justify-center p-4 gap-1 w-full h-full active:bg-[#002063] rounded-lg"
            >
              <Users />
              Funcionários
            </a>
          </li>
          <li className="bg-[#022672] text-white rounded-lg h-25 flex items-center justify-center hover:bg-[#0034a3] transition-all duration-300">
            <a
              href="#"
              className="flex flex-col items-center justify-center p-4 gap-1 w-full h-full active:bg-[#002063] rounded-lg"
            >
              <Users />
              Funcionários
            </a>
          </li>
          <li className="bg-[#022672] text-white rounded-lg h-25 flex items-center justify-center hover:bg-[#0034a3] transition-all duration-300">
            <a
              href="#"
              className="flex flex-col items-center justify-center p-4 gap-1 w-full h-full active:bg-[#002063] rounded-lg"
            >
              <Users />
              Funcionários
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Principal;
