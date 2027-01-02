import { lazy, Suspense, useState, Component, type ReactNode } from "react";
import { Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { clientePrivado, useSessao } from "@/modulos/sessao/sessao";
import type { components } from "@/compartilhado/api/contrato";
import { Botao } from "@/compartilhado/interface/Botao";
import { Estado } from "@/compartilhado/interface/Estado";
import { situacoes } from "@/modulos/chamados/CartaoChamado";

const MapaInterativo = lazy(() => import("@/modulos/mapa/MapaInterativo"));
export type Ponto = components["schemas"]["Ponto"];
class LimiteMapa extends Component<{ children: ReactNode }> {
  state = { falha: false };
  static getDerivedStateFromError() {
    return { falha: true };
  }
  render() {
    return this.state.falha ? (
      <p role="alert">Mapa indisponível. Use a lista de pontos.</p>
    ) : (
      this.props.children
    );
  }
}

export function Mapa() {
  const { conta } = useSessao();
  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Mapa de chamados</h1>
        <Link to="/cidadao" className="py-2 font-semibold text-acao">
          Ver lista completa
        </Link>
      </div>
      {conta?.prefeitura && (
        <Pontos
          key={conta.id + "-" + conta.prefeitura.id}
          municipio={conta.prefeitura.id}
          conta={conta.id}
        />
      )}
    </>
  );
}
function Pontos({ conta, municipio }: { conta: number; municipio: number }) {
  const [page, paginar] = useState(1);
  const [selecionado, selecionar] = useState<Ponto>();
  const [ativo, ativar] = useState(false);
  const [erro, falhar] = useState(false);
  const consulta = useQuery({
    queryKey: ["chamados", "mapa", conta, municipio, page],
    gcTime: 0,
    queryFn: async ({ signal }) =>
      (
        await clientePrivado().GET("/api/v1/chamados/mapa/", {
          params: { query: { page, tamanho: 100 } },
          signal,
        })
      ).data!,
  });
  if (consulta.isError)
    return (
      <Estado
        tipo="erro"
        mensagem="Pontos indisponíveis."
        tentarNovamente={() => void consulta.refetch()}
      />
    );
  if (consulta.isPending || consulta.isFetching)
    return <Estado tipo="carregando" mensagem="Buscando pontos…" />;
  const pontos = consulta.data.results.filter(
    (p) =>
      Number.isFinite(p.latitude) &&
      Math.abs(p.latitude) <= 90 &&
      Number.isFinite(p.longitude) &&
      Math.abs(p.longitude) <= 180,
  );
  if (!pontos.length)
    return (
      <Estado
        tipo="vazio"
        mensagem="Nenhum chamado com localização nesta página."
      />
    );
  const atual = pontos.find((p) => p.id === selecionado?.id);
  function mudar(numero: number) {
    selecionar(undefined);
    paginar(numero);
  }
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(15rem,1fr)_2fr]">
      <section className="grid min-w-0 content-start gap-3 lg:col-start-2 lg:row-start-1">
        {!ativo ? (
          <div className="grid justify-items-start gap-4 rounded-2xl bg-superficie p-6">
            <p>
              O mapa usa o OpenStreetMap. Ao abrir, o provedor recebe pedidos de
              imagens da região exibida.
            </p>
            <Botao onClick={() => ativar(true)}>Carregar mapa</Botao>
          </div>
        ) : erro ? (
          <Estado
            tipo="erro"
            mensagem="Mapa indisponível. Use a lista de pontos."
            tentarNovamente={() => falhar(false)}
          />
        ) : (
          <LimiteMapa>
            <Suspense fallback={<p role="status">Abrindo mapa…</p>}>
              <MapaInterativo
                key={page}
                pontos={pontos}
                selecionar={selecionar}
                falhar={() => falhar(true)}
              />
            </Suspense>
          </LimiteMapa>
        )}
        <div aria-live="polite">
          {atual && (
            <article className="grid gap-2 rounded-xl bg-superficie p-4 shadow-sm">
              <h2 className="font-bold">
                {atual.categoria} · #{atual.id}
              </h2>
              <p>{situacoes[atual.status]}</p>
              <Link
                to={"/cidadao/chamados/" + atual.id}
                state={{ origem: "lista" }}
                className="py-2 font-semibold text-acao"
              >
                Ver andamento
              </Link>
            </article>
          )}
        </div>
      </section>
      <section className="grid content-start gap-3">
        <h2 className="font-bold">Pontos nesta página · {pontos.length}</h2>
        <ul className="grid gap-2">
          {pontos.map((p) => (
            <li key={p.id}>
              <button
                className="grid w-full gap-1 rounded-xl border border-current/15 bg-superficie p-4 text-left aria-pressed:border-acao"
                aria-pressed={atual?.id === p.id}
                onClick={() => selecionar(p)}
              >
                <strong>
                  #{p.id} · {p.categoria}
                </strong>
                <span>{situacoes[p.status]}</span>
              </button>
            </li>
          ))}
        </ul>
        {(consulta.data.previous || consulta.data.next) && (
          <div className="flex gap-2">
            <Botao
              secundario
              disabled={!consulta.data.previous}
              onClick={() => mudar(page - 1)}
            >
              Anterior
            </Botao>
            <Botao
              secundario
              disabled={!consulta.data.next}
              onClick={() => mudar(page + 1)}
            >
              Próxima
            </Botao>
          </div>
        )}
      </section>
    </div>
  );
}
