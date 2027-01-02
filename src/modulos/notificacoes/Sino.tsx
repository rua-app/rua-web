import { NavLink } from "react-router";
import { Bell } from "lucide-react";
import { useAvisos } from "./avisos";
export function Sino({
  conta,
  municipio,
}: {
  conta: number;
  municipio: number;
}) {
  const { data, isError } = useAvisos(conta, municipio);
  const total = !isError ? data?.filter((a) => !a.lida).length : undefined;
  return (
    <NavLink
      to="/cidadao/notificacoes"
      title="Notificações"
      aria-label={
        total === undefined
          ? "Notificações"
          : "Notificações, " + total + " não lidas"
      }
      className="relative grid size-9 shrink-0 place-items-center rounded-xl hover:bg-nuvem aria-[current=page]:text-acao lg:mr-2"
    >
      <Bell size={20} aria-hidden />
      {!!total && (
        <span className="absolute -top-1 -right-1 rounded-full border-2 border-white bg-acao px-1 text-[0.625rem] font-bold text-white">
          {total > 99 ? "99+" : total}
        </span>
      )}
    </NavLink>
  );
}
