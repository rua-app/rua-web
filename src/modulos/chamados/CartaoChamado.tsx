import {
  ChevronRight,
  ArrowUpRight,
  Clock3,
  Globe2,
  LockKeyhole,
  MapPinned,
  Tag,
} from "lucide-react";
import type { components } from "@/compartilhado/api/contrato";
export type Resumo = components["schemas"]["Resumo"];
export const situacoes = {
  EM_ANALISE: "Em análise",
  ABERTO: "Aberto",
  FECHADO: "Fechado",
};
export const cores = {
  EM_ANALISE: "bg-amber-100 text-amber-900",
  ABERTO: "bg-blue-50 text-blue-700",
  FECHADO: "bg-emerald-100 text-emerald-950",
};
const formato = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeStyle: "short",
});
export function CartaoChamado({
  chamado,
  imagem,
}: {
  chamado: Resumo;
  imagem?: string;
}) {
  const Visibilidade = chamado.publico ? Globe2 : LockKeyhole;
  return (
    <article className="grid h-full grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-2 rounded-2xl border border-linha bg-superficie p-2.5 shadow-[0_4px_10px_#1024430e] lg:gap-x-5 lg:rounded-3xl lg:p-3.5">
      {imagem ? (
        <img
          className="size-20 rounded-xl object-cover lg:row-span-2 lg:h-32 lg:w-40"
          alt=""
          src={imagem}
        />
      ) : (
        <div
          aria-hidden
          className="grid size-20 place-items-center rounded-xl bg-linear-to-br from-blue-50 to-sky-100 text-blue-600 lg:row-span-2 lg:h-32 lg:w-36"
        >
          <MapPinned size={34} strokeWidth={1.5} />
        </div>
      )}
      <div className="grid min-w-0 gap-1.5 wrap-anywhere">
        <div className="flex flex-wrap items-center justify-between gap-1 text-xs font-bold">
          <span
            className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 ${cores[chamado.status]}`}
          >
            <span className="size-1.5 rounded-full bg-current" />
            {situacoes[chamado.status]}
          </span>
          <span className="text-suave">#{chamado.id}</span>
        </div>
        <h3 className="font-bold leading-tight lg:text-xl">{chamado.titulo}</h3>
        <p className="flex items-center gap-1.5 text-xs text-suave lg:text-sm">
          <Tag aria-hidden size={14} />
          {chamado.categoria}
        </p>
      </div>
      <div className="col-span-2 flex flex-wrap items-center gap-2 border-t border-linha pt-2 text-xs text-suave lg:col-span-1 lg:gap-5 lg:border-none lg:pt-0">
        <time
          className="flex items-center gap-1.5"
          dateTime={chamado.criado_em}
        >
          <Clock3 size={14} aria-hidden />
          {formato.format(new Date(chamado.criado_em))}
        </time>
        <span className="flex items-center gap-1.5">
          <Visibilidade aria-hidden size={14} />
          {chamado.publico ? "Público" : "Privado"}
        </span>
        <ChevronRight
          aria-hidden
          size={17}
          className="ml-auto text-acao lg:hidden"
        />
        <ArrowUpRight
          className="ml-auto hidden text-acao lg:block"
          size={21}
          aria-hidden
        />
      </div>
    </article>
  );
}
