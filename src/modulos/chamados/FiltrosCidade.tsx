import { useState, type FormEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation, useSearchParams } from "react-router";
import { clientePrivado } from "@/modulos/sessao/sessao";
import { Botao } from "@/compartilhado/interface/Botao";
import { Campo } from "@/compartilhado/interface/Campo";
import { Estado } from "@/compartilhado/interface/Estado";
import { situacoes } from "./CartaoChamado";
import { lerFiltros } from "./filtros";
import { ListaChamados } from "./ListaChamados";
import type { components } from "@/compartilhado/api/contrato";

export function useCategorias(municipioId: number) {
  return useQuery({
    queryKey: ["categorias", municipioId],
    queryFn: async ({ signal }) => {
      const categorias: components["schemas"]["Categoria"][] = [];
      for (let page = 1; ; page++) {
        const { data } = await clientePrivado().GET("/api/v1/categorias/", {
          params: { query: { page, tamanho: 100 } },
          signal,
        });
        if (!data) throw new Error("Categorias indisponíveis");
        categorias.push(...data.results);
        if (!data.next) return categorias;
      }
    },
  });
}

export function FiltrosCidade({
  contaId,
  municipioId,
}: {
  contaId: number;
  municipioId: number;
}) {
  const local = useLocation();
  const [parametros, definir] = useSearchParams();
  const [erro, avisar] = useState("");
  const categorias = useCategorias(municipioId);
  const filtros = lerFiltros(parametros);
  const protocolo =
    local.state?.municipio === municipioId && local.state?.conta === contaId
      ? local.state.protocolo
      : undefined;
  function aplicar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const valores = new FormData(evento.currentTarget);
    const novos = new URLSearchParams();
    for (const [nome, valor] of valores)
      if (valor) novos.set(nome, String(valor));
    if (!lerFiltros(novos)) {
      avisar("Confira as datas e os filtros.");
      return;
    }
    avisar("");
    definir(novos);
  }
  function buscar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const id = Number(new FormData(evento.currentTarget).get("protocolo"));
    if (!Number.isSafeInteger(id) || id < 1) {
      avisar("Informe um protocolo válido.");
      return;
    }
    avisar("");
    definir(
      {},
      { state: { protocolo: id, municipio: municipioId, conta: contaId } },
    );
  }
  return (
    <>
      <div key={local.key} className="mb-5 grid gap-3">
        <form onSubmit={buscar} className="flex flex-wrap items-end gap-2">
          <div className="min-w-32 flex-1">
            <Campo
              type="search"
              rotulo="Protocolo"
              inputMode="numeric"
              name="protocolo"
              pattern="[0-9]+"
              required
              defaultValue={protocolo}
            />
          </div>
          <Botao type="submit">Buscar</Botao>
        </form>
        <details className="rounded-xl bg-superficie p-4">
          <summary className="cursor-pointer font-semibold text-acao">
            Filtros da lista
          </summary>
          <form onSubmit={aplicar} className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold">
              Situação
              <select
                name="status"
                className="min-h-11 rounded-xl border bg-superficie px-3"
                defaultValue={filtros?.status}
              >
                <option value="">Todas</option>
                {Object.entries(situacoes).map(([valor, rotulo]) => (
                  <option key={valor} value={valor}>
                    {rotulo}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              Categoria
              <select
                key={categorias.data?.length}
                name="categoria"
                className="min-h-11 min-w-0 rounded-xl border bg-superficie px-3"
                defaultValue={filtros?.categoria}
              >
                <option value="">Todas</option>
                {categorias.data?.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nome}
                  </option>
                ))}
              </select>
            </label>
            {categorias.isError && (
              <Estado
                tipo="erro"
                mensagem="Categorias indisponíveis."
                tentarNovamente={() => void categorias.refetch()}
              />
            )}
            <Campo
              type="date"
              name="inicio"
              rotulo="De"
              defaultValue={filtros?.inicio}
            />
            <Campo
              type="date"
              name="fim"
              rotulo="Até"
              defaultValue={filtros?.fim}
            />
            <Botao type="submit">Aplicar filtros</Botao>
          </form>
        </details>
        {(parametros.size > 0 || protocolo || erro) && (
          <Botao
            secundario
            onClick={() => {
              avisar("");
              definir({});
            }}
          >
            Limpar filtros
          </Botao>
        )}
        {(erro || !filtros) && (
          <p role="alert" className="text-erro">
            {erro || "Há parâmetros inválidos. Limpe os filtros."}
          </p>
        )}
      </div>
      {filtros && (
        <ListaChamados
          contaId={contaId}
          municipioId={municipioId}
          filtros={filtros}
          protocolo={protocolo}
          paginar={(page) => {
            const proximos = new URLSearchParams(parametros);
            proximos.set("page", String(page));
            definir(proximos);
          }}
        />
      )}
    </>
  );
}
