import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import type { Filtros } from "./filtros";
import { ErroApi } from "@/compartilhado/api/cliente";
import { clientePrivado } from "@/modulos/sessao/sessao";
import { Estado } from "@/compartilhado/interface/Estado";
import { Botao } from "@/compartilhado/interface/Botao";
import { CartaoChamado, type Resumo } from "./CartaoChamado";

export function ListaChamados({
  contaId,
  municipioId,
  filtros = {},
  protocolo,
  paginar,
}: {
  contaId: number;
  municipioId: number;
  filtros?: Filtros;
  protocolo?: number;
  paginar?: (pagina: number) => void;
}) {
  const page = filtros.page ?? 1;
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ["chamados", contaId, municipioId, filtros, protocolo],
    queryFn: async ({ signal }) => {
      if (protocolo) {
        try {
          const { data } = await clientePrivado().GET(
            "/api/v1/chamados/{pk}/",
            { params: { path: { pk: protocolo } }, signal },
          );
          return { results: data ? [data] : [], next: null, previous: null };
        } catch (e) {
          if (e instanceof ErroApi && e.status === 404)
            return { results: [], next: null, previous: null };
          throw e;
        }
      }
      return (
        await clientePrivado().GET("/api/v1/chamados/", {
          params: { query: { ...filtros, page } },
          signal,
        })
      ).data!;
    },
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
      <Estado
        tipo="vazio"
        mensagem={
          protocolo || Object.keys(filtros).length
            ? "Nenhum chamado encontrado."
            : "Nenhum chamado disponível nesta cidade."
        }
      />
    );
  return <Resultados data={data} page={page} paginar={paginar} />;
}
export function Resultados({
  data,
  page,
  paginar,
  grade,
}: {
  data: { results: Resumo[]; next: string | null; previous: string | null };
  page: number;
  paginar?: (page: number) => void;
  grade?: boolean;
}) {
  return (
    <>
      {" "}
      <ul
        className={grade ? "grid gap-4 lg:grid-cols-2" : "grid gap-3 lg:gap-4"}
      >
        {data.results.map((chamado) => (
          <li key={chamado.id}>
            <Link
              className="block h-full rounded-2xl hover:shadow-md"
              state={{ origem: "lista" }}
              to={"/cidadao/chamados/" + chamado.id}
            >
              <CartaoChamado chamado={chamado} />
            </Link>
          </li>
        ))}
      </ul>
      {paginar && (data.previous || data.next) && (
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
