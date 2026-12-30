import { NavLink, Outlet, useLocation } from "react-router";
import { useLayoutEffect, useRef } from "react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { SeletorTema } from "@/compartilhado/tema/SeletorTema";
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
  acoes?: ReactNode;
}

export function EstruturaInterna({
  area,
  destinos,
  identificacao,
  acoes,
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
    <div className="grid h-dvh grid-rows-[auto_minmax(0,1fr)_auto] lg:grid-cols-[12rem_minmax(0,1fr)] lg:grid-rows-[auto_minmax(0,1fr)]">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-20 focus:bg-superficie focus:p-3"
      >
        Ir para o conteúdo
      </a>
      <header className="flex flex-wrap items-center gap-3 border-b border-current/15 bg-superficie px-3 py-2 lg:col-span-2 lg:px-6">
        <span className="flex items-center text-lg font-bold">
          <img
            alt=""
            width="48"
            height="48"
            className="rounded-full"
            src={marca}
          />
          RUA {area}
        </span>
        {identificacao && (
          <span className="min-w-0 wrap-anywhere text-sm font-medium">
            {identificacao}
          </span>
        )}
        <div className="ml-auto flex flex-wrap items-center gap-3">
          <SeletorTema />
          {acoes}
        </div>
      </header>
      <nav
        aria-label={"RUA " + area}
        className="row-start-3 flex overflow-auto border-t border-current/15 bg-superficie p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:row-start-2 lg:flex-col lg:gap-2 lg:border-r lg:border-t-0"
      >
        {destinos.map(({ nome, caminho, icone: Icone }) => (
          <NavLink
            key={caminho}
            to={caminho}
            end
            className="flex min-h-12 min-w-14 flex-1 flex-col items-center justify-center gap-1 rounded-lg px-1 py-2 text-center text-xs font-medium hover:underline aria-[current=page]:bg-acao/10 aria-[current=page]:font-bold aria-[current=page]:text-acao lg:flex-none lg:flex-row lg:justify-start lg:gap-3 lg:px-3 lg:text-sm"
          >
            <Icone size={20} aria-hidden />
            <span className="max-w-full wrap-anywhere">{nome}</span>
          </NavLink>
        ))}
      </nav>
      <main
        ref={conteudo}
        id="conteudo"
        tabIndex={-1}
        className="col-start-1 row-start-2 min-w-0 overflow-auto px-4 py-6 lg:col-start-2 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
