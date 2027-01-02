import { useState, type FormEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, SlidersHorizontal, ChevronRight } from "lucide-react";
import { Link, useLocation, useSearchParams } from "react-router";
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
      <div
        key={local.key}
        className="mb-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2"
      >
        <form
          role="search"
          onSubmit={buscar}
          className="flex items-center rounded-xl border border-linha bg-nuvem text-suave lg:fixed lg:z-10 lg:top-4 lg:left-[46%] lg:w-[27vw]"
        >
          <button
            type="submit"
            aria-label="Buscar"
            className="grid size-11 place-items-center rounded-xl hover:text-acao"
          >
            <Search aria-hidden size={19} />
          </button>
          <input
            className="min-h-11 min-w-0 flex-1 pr-3 text-sm placeholder:text-suave"
            type="search"
            aria-label="Protocolo"
            placeholder="Buscar por protocolo"
            inputMode="numeric"
            name="protocolo"
            pattern="[0-9]+"
            required
            defaultValue={protocolo}
          />
        </form>
        <h2 className="hidden text-2xl font-bold lg:block">
          Chamados da cidade
        </h2>
        <details className="group contents">
          <summary className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-acao text-white lg:border lg:border-linha lg:bg-white lg:px-4 lg:text-sm lg:font-semibold lg:text-texto lg:group-open:text-acao">
            <SlidersHorizontal aria-hidden size={19} />
            <span className="sr-only lg:not-sr-only">Filtros</span>
          </summary>
          <form
            onSubmit={aplicar}
            className="col-span-full mt-2 grid gap-4 rounded-2xl border border-linha p-4 sm:grid-cols-2"
          >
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
            className="col-span-full"
            onClick={() => {
              avisar("");
              definir({});
            }}
          >
            Limpar filtros
          </Botao>
        )}
        {(erro || !filtros) && (
          <p role="alert" className="col-span-full text-erro">
            {erro || "Há parâmetros inválidos. Limpe os filtros."}
          </p>
        )}
      </div>
      <div className="mb-3 flex items-center justify-between text-sm font-bold lg:hidden">
        <span>
          {protocolo || parametros.size ? "Resultados" : "Em destaque"}
        </span>
        <Link
          className="flex items-center gap-1 py-1 text-acao"
          to="/cidadao/mapa"
        >
          Ver mapa <ChevronRight aria-hidden size={16} />
        </Link>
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
