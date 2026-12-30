import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { clientePrivado } from "@/modulos/sessao/sessao";
import { Estado } from "@/compartilhado/interface/Estado";
import { Botao } from "@/compartilhado/interface/Botao";
import { CartaoChamado } from "./CartaoChamado";

export function ListaChamados({
  contaId,
  municipioId,
}: {
  contaId: number;
  municipioId: number;
}) {
  const [page, paginar] = useState(1);
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ["chamados", contaId, municipioId, page],
    queryFn: async ({ signal }) =>
      (
        await clientePrivado().GET("/api/v1/chamados/", {
          params: { query: { page } },
          signal,
        })
      ).data!,
  });
  if (isPending)
    return <Estado tipo="carregando" mensagem="Buscando chamados…" />;
  if (isError)
    return (
      <Estado
        tipo="erro"
        mensagem="Não foi possível carregar os chamados."
        tentarNovamente={() => void refetch()}
      />
    );
  if (!data.results.length)
    return (
      <Estado tipo="vazio" mensagem="Nenhum chamado disponível nesta cidade." />
    );
  return (
    <>
      <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {data.results.map((chamado) => (
          <li key={chamado.id}>
            <CartaoChamado chamado={chamado} />
          </li>
        ))}
      </ul>
      {(data.previous || data.next) && (
        <nav
          aria-label="Páginas de chamados"
          className="mt-5 flex flex-wrap items-center justify-center gap-3"
        >
          <Botao
            secundario
            disabled={!data.previous}
            onClick={() => paginar(page - 1)}
          >
            Anterior
          </Botao>
          <span>Página {page}</span>
          <Botao
            secundario
            disabled={!data.next}
            onClick={() => paginar(page + 1)}
          >
            Próxima
          </Botao>
        </nav>
      )}
    </>
  );
}
