import { useId, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/compartilhado/api/cliente";
import { Campo } from "@/compartilhado/interface/Campo";
import { Botao } from "@/compartilhado/interface/Botao";
import { Estado } from "@/compartilhado/interface/Estado";

export function Municipio({
  valor,
  selecionar,
  erro,
}: {
  valor: string;
  selecionar: (valor: string) => void;
  erro?: string;
}) {
  const [busca, buscar] = useState("");
  const [page, paginar] = useState(1);
  const id = useId();
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ["municipios", busca, page],
    queryFn: async ({ signal }) =>
      (
        await api.GET("/api/v1/municipios/", {
          params: { query: { busca, page } },
          signal,
        })
      ).data!,
  });
  function mudarPagina(pagina: number) {
    selecionar("");
    paginar(pagina);
  }
  return (
    <div className="grid gap-2">
      <Campo
        rotulo="Buscar município"
        type="search"
        value={busca}
        onChange={(e) => {
          buscar(e.target.value);
          mudarPagina(1);
        }}
      />
      <label htmlFor={id} className="text-sm font-semibold">
        Município de residência
      </label>
      <select
        id={id}
        className="min-h-11 w-full min-w-0 rounded-xl border bg-superficie px-3"
        value={valor}
        onChange={(e) => selecionar(e.target.value)}
        disabled={!data?.results.length}
        aria-invalid={!!erro}
        aria-describedby={erro ? id + "-erro" : undefined}
      >
        <option value="">Selecione o município</option>
        {data?.results.map((m) => (
          <option key={m.id} value={m.id}>
            {m.municipio}, {m.uf}
          </option>
        ))}
      </select>
      {erro && (
        <p id={id + "-erro"} className="text-erro" role="alert">
          {erro}
        </p>
      )}
      {isPending && <span role="status">Buscando municípios…</span>}
      {isError && (
        <Estado
          tipo="erro"
          mensagem="Não foi possível buscar os municípios."
          tentarNovamente={() => void refetch()}
        />
      )}
      {data && !data.results.length && (
        <span role="status">Nenhum município encontrado.</span>
      )}
      {(data?.previous || data?.next) && (
        <div className="flex gap-2">
          <Botao
            secundario
            disabled={!data.previous}
            onClick={() => mudarPagina(page - 1)}
          >
            Anterior
          </Botao>
          <Botao
            secundario
            disabled={!data.next}
            onClick={() => mudarPagina(page + 1)}
          >
            Próxima
          </Botao>
        </div>
      )}
    </div>
  );
}
