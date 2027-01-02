import { useQuery } from "@tanstack/react-query";
import { Link, useSearchParams } from "react-router";
import { ChevronRight, Plus } from "lucide-react";
import { clientePrivado, useSessao } from "@/modulos/sessao/sessao";
import { Estado } from "@/compartilhado/interface/Estado";
import { Resultados } from "@/modulos/chamados/ListaChamados";

type Aba = "criei" | "acompanho";
function usePessoais(conta: number, municipio: number, aba: Aba, page: number) {
  return useQuery({
    queryKey: ["pessoais", conta, municipio, aba, page],
    gcTime: 0,
    queryFn: async ({ signal }) => {
      const filtro = aba === "criei" ? { meus: true } : { acompanhados: true };
      const { data } = await clientePrivado().GET("/api/v1/chamados/", {
        params: { query: { ...filtro, page } },
        signal,
      });
      if (!data) throw new Error("Lista indisponível");
      return data;
    },
  });
}
export function MeusChamados() {
  const { conta } = useSessao();
  return conta?.prefeitura ? (
    <Painel conta={conta.id} municipio={conta.prefeitura.id} />
  ) : (
    <Estado tipo="vazio" mensagem="Município de residência indisponível." />
  );
}
function Painel({ conta, municipio }: { conta: number; municipio: number }) {
  const [params, definir] = useSearchParams();
  const aba = params.get("aba") === "acompanho" ? "acompanho" : "criei";
  const pagina = Number(params.get("page"));
  const page = Number.isSafeInteger(pagina) && pagina > 0 ? pagina : 1;
  const listas = {
    criei: usePessoais(conta, municipio, "criei", aba === "criei" ? page : 1),
    acompanho: usePessoais(
      conta,
      municipio,
      "acompanho",
      aba === "acompanho" ? page : 1,
    ),
  };
  const atual = listas[aba];
  function paginar(n: number) {
    definir({ aba, page: String(n) });
  }
  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold lg:text-3xl">Meus chamados</h1>
          <p className="hidden mt-2 text-suave lg:block">
            Acompanhe os pedidos que você abriu e as ocorrências do bairro.
          </p>
        </div>
        <Link
          to="/cidadao/registrar"
          className="hidden lg:flex items-center gap-2 rounded-xl bg-acao px-5 py-3 text-white font-semibold"
        >
          <Plus aria-hidden size={18} />
          Registrar problema
        </Link>
      </div>
      <nav
        aria-label="Listas de chamados"
        className="flex gap-6 border-b border-linha mb-6 mt-3"
      >
        {(["criei", "acompanho"] as const).map((item) => (
          <Link
            key={item}
            aria-current={aba === item ? "page" : undefined}
            className="py-3 font-semibold text-suave border-b-2 border-transparent aria-[current=page]:text-acao aria-[current=page]:border-acao"
            to={"?aba=" + item}
          >
            {item === "criei" ? "Criei" : "Acompanho"}{" "}
            {listas[item].data?.count}
          </Link>
        ))}
      </nav>
      {atual.isError ? (
        <Estado
          tipo="erro"
          mensagem="Não foi possível consultar a lista."
          tentarNovamente={() => void atual.refetch()}
        />
      ) : atual.isPending ? (
        <Estado tipo="carregando" mensagem="Buscando chamados…" />
      ) : atual.data.results.length ? (
        <Resultados grade data={atual.data} page={page} paginar={paginar} />
      ) : (
        <Estado
          tipo="vazio"
          mensagem={
            aba === "criei"
              ? "Você ainda não criou chamados."
              : "Você ainda não acompanha chamados."
          }
        />
      )}
      {page > 1 && (atual.isError || atual.data?.results.length === 0) && (
        <Link className="text-acao font-semibold" to={"?aba=" + aba}>
          Voltar à primeira página
        </Link>
      )}
      <Link
        className="mt-3 flex justify-end items-center gap-2 py-3 text-sm font-semibold text-acao"
        to="/cidadao"
      >
        Ver todos na cidade <ChevronRight size={16} aria-hidden />
      </Link>
    </>
  );
}
