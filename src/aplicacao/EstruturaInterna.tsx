import { NavLink, Outlet, useLocation } from "react-router";
import { useLayoutEffect, useRef } from "react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { MapPin } from "lucide-react";
import marca from "@/marca.png";

export interface Destino {
  caminho: string;
  nome: string;
  icone: LucideIcon;
}

interface Propriedades {
  area: "Cidadão" | "Gestão";
  destinos: Destino[];
  identificacao?: string;
  nomeConta?: string;
  acoes?: ReactNode;
  avisos?: ReactNode;
}

export function EstruturaInterna({
  area,
  destinos,
  identificacao,
  nomeConta,
  acoes,
  avisos,
}: Propriedades) {
  const { key } = useLocation();
  const posicoes = useRef(new Map<string, number>());
  const conteudo = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const elemento = conteudo.current;
    if (!elemento) return;
    elemento.scrollTop = posicoes.current.get(key) ?? 0;
    return () => {
      posicoes.current.set(key, elemento.scrollTop);
    };
  }, [key]);
  return (
    <div className="grid h-dvh grid-rows-[auto_minmax(0,1fr)_auto] lg:grid-cols-[5.25rem_minmax(0,1fr)] lg:grid-rows-[auto_minmax(0,1fr)]">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-20 focus:bg-superficie focus:p-3"
      >
        Ir para o conteúdo
      </a>
      <header className="flex min-w-0 items-center gap-3 border-b border-linha px-4 py-3 lg:col-span-2 lg:gap-6 lg:pr-9 lg:pl-0 lg:py-0">
        <span className="flex items-center gap-3 font-bold text-xl lg:text-3xl lg:gap-6">
          <span className="grid w-7 place-items-center lg:h-19 lg:w-21 lg:border-r lg:border-linha">
            <img alt="" className="w-7 lg:w-10 scale-150" src={marca} />
          </span>
          RUA
        </span>
        {identificacao && (
          <span
            title={identificacao}
            className="flex min-w-0 items-center gap-2 border-l border-linha pl-3 text-sm font-semibold text-suave lg:max-w-[20%] lg:pl-6 lg:text-texto"
          >
            <MapPin
              size={19}
              aria-hidden
              className="hidden shrink-0 text-acao lg:block"
            />
            <span className="truncate">{identificacao}</span>
          </span>
        )}
        <div className="ml-auto flex shrink-0 items-center gap-2 lg:max-w-[22%] lg:gap-3">
          {avisos}
          {nomeConta && (
            <>
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-blue-50 font-bold text-acao text-xs lg:size-11 lg:text-sm">
                {nomeConta
                  .trim()
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((p) => p[0])
                  .join("")
                  .toUpperCase()}
              </span>
              <span className="hidden min-w-0 text-sm lg:grid">
                <strong className="truncate">{nomeConta}</strong>
                <span className="text-xs text-suave">{area}</span>
              </span>
            </>
          )}
          <div className="lg:hidden">{acoes}</div>
        </div>
      </header>
      <nav
        aria-label={"RUA " + area}
        className="row-start-3 flex overflow-auto border-t border-linha bg-superficie pb-[max(0.375rem,env(safe-area-inset-bottom))] lg:row-start-2 lg:flex-col lg:items-center lg:gap-3 lg:border-r lg:border-t-0 lg:py-7"
      >
        {destinos.map(({ nome, caminho, icone: Icone }) => (
          <NavLink
            key={caminho}
            title={nome}
            to={caminho}
            end
            className="relative flex min-h-16 min-w-14 flex-1 flex-col items-center justify-end gap-1 py-1 text-center text-xs font-medium text-suave hover:text-acao aria-[current=page]:font-bold aria-[current=page]:text-acao aria-[current=page]:before:absolute aria-[current=page]:before:top-0 aria-[current=page]:before:h-0.5 aria-[current=page]:before:w-8 aria-[current=page]:before:rounded-full aria-[current=page]:before:bg-acao lg:min-h-13 lg:min-w-13 lg:flex-none lg:justify-center lg:rounded-2xl lg:aria-[current=page]:bg-blue-50 lg:aria-[current=page]:before:top-2.5 lg:aria-[current=page]:before:-left-4 lg:aria-[current=page]:before:h-8 lg:aria-[current=page]:before:w-1"
          >
            <span
              className={
                nome === "Registrar"
                  ? "grid size-10 place-items-center rounded-2xl bg-acao text-white lg:size-12"
                  : ""
              }
            >
              <Icone size={22} aria-hidden />
            </span>
            <span className="max-w-full wrap-anywhere lg:sr-only">{nome}</span>
          </NavLink>
        ))}
        <div className="mt-auto hidden lg:block">{acoes}</div>
      </nav>
      <main
        ref={conteudo}
        id="conteudo"
        tabIndex={-1}
        className="col-start-1 row-start-2 min-w-0 overflow-auto px-4 py-4 lg:col-start-2 lg:px-9 lg:py-7"
      >
        <div className="mx-auto max-w-[88rem]">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
