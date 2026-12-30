import type { components } from "@/compartilhado/api/contrato";
export type Resumo = components["schemas"]["Resumo"];
export const situacoes = {
  EM_ANALISE: "Em análise",
  ABERTO: "Aberto",
  FECHADO: "Fechado",
};
const cores = {
  EM_ANALISE: "bg-amber-100 text-amber-950",
  ABERTO: "bg-blue-100 text-blue-950",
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
  return (
    <article className="flex h-full items-center gap-3 rounded-2xl border border-current/15 bg-superficie p-4 shadow-sm">
      {imagem && (
        <img className="size-20 rounded-xl object-cover" alt="" src={imagem} />
      )}
      <div className="grid min-w-0 flex-1 gap-2 wrap-anywhere">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
          <span className={`rounded-full px-2 py-1 ${cores[chamado.status]}`}>
            {situacoes[chamado.status]}
          </span>
          <span>#{chamado.id}</span>
        </div>
        <h2 className="font-bold">{chamado.titulo}</h2>
        <p className="text-sm">{chamado.categoria}</p>
        <div className="flex flex-wrap justify-between gap-2 text-xs">
          <time dateTime={chamado.criado_em}>
            {formato.format(new Date(chamado.criado_em))}
          </time>
          <span>{chamado.publico ? "Público" : "Privado"}</span>
        </div>
      </div>
    </article>
  );
}
