import { Participacao } from "@/modulos/chamados/Comentarios";
import { Acompanhamento } from "@/modulos/chamados/Acompanhamento";
import { useState } from "react";
import { Galeria } from "@/modulos/anexos/Galeria";
import { Link, useParams, useLocation, useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, MapPin } from "lucide-react";
import { ErroApi } from "@/compartilhado/api/cliente";
import { Estado } from "@/compartilhado/interface/Estado";
import { Botao } from "@/compartilhado/interface/Botao";
import { clientePrivado, useSessao } from "@/modulos/sessao/sessao";
import { situacoes, cores } from "@/modulos/chamados/CartaoChamado";

const formato = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "medium",
  timeStyle: "short",
});
function DataHora({ valor }: { valor: string }) {
  return (
    <time className="text-sm" dateTime={valor}>
      {formato.format(new Date(valor))}
    </time>
  );
}
export function DetalheChamado() {
  const { id } = useParams();
  const pk = Number(id);
  const local = useLocation();
  const navegar = useNavigate();
  return (
    <>
      {local.state?.origem === "notificacoes" ? (
        <button
          className="mb-4 flex min-h-11 items-center gap-2 font-semibold text-acao"
          onClick={() => navegar(-1)}
        >
          <ArrowLeft aria-hidden size={18} />
          Voltar às notificações
        </button>
      ) : local.state?.origem === "lista" ? (
        <button
          className="mb-4 inline-flex min-h-11 items-center gap-2 font-semibold text-acao"
          onClick={() => navegar(-1)}
        >
          <ArrowLeft aria-hidden size={18} />
          Voltar à lista
        </button>
      ) : (
        <Link
          className="mb-4 inline-block py-2 font-semibold text-acao"
          to="/cidadao"
        >
          Chamados da cidade
        </Link>
      )}
      {Number.isSafeInteger(pk) && pk > 0 && String(pk) === id ? (
        <Conteudo key={pk} pk={pk} />
      ) : (
        <Estado tipo="erro" mensagem="Chamado indisponível." />
      )}
    </>
  );
}
function Conteudo({ pk }: { pk: number }) {
  const [page, paginar] = useState(1);
  const { conta } = useSessao();
  const consulta = useQuery({
    queryKey: ["detalhe", conta?.id, conta?.prefeitura?.id, pk, page],
    gcTime: 0,
    queryFn: async ({ signal }) => {
      const cliente = clientePrivado();
      const { data: chamado } = await cliente.GET("/api/v1/chamados/{pk}/", {
        params: { path: { pk } },
        signal,
      });
      const { data: etapas } = await cliente.GET(
        "/api/v1/chamados/{pk}/etapas/",
        { params: { path: { pk }, query: { page } }, signal },
      );
      if (!chamado || !etapas) throw new Error("Resposta incompleta");
      return { chamado, etapas };
    },
  });
  if (consulta.isError) {
    const reservado =
      consulta.error instanceof ErroApi &&
      [403, 404].includes(consulta.error.status);
    return (
      <Estado
        tipo="erro"
        mensagem={
          reservado
            ? "Chamado indisponível."
            : "Não foi possível carregar o chamado."
        }
        tentarNovamente={reservado ? undefined : () => void consulta.refetch()}
      />
    );
  }
  if (consulta.isPending || consulta.isFetching)
    return <Estado tipo="carregando" mensagem="Carregando chamado…" />;
  const { chamado, etapas } = consulta.data;
  const { localizacao } = chamado;
  const andamento = (
    <>
      {!etapas.results.length ? (
        <p>Nenhuma etapa publicada.</p>
      ) : (
        <ol className="grid gap-5">
          {etapas.results.map((etapa) => (
            <li
              key={etapa.id}
              className="grid gap-1 border-l-2 border-acao pl-4"
            >
              <strong>{etapa.orgao}</strong>
              <DataHora valor={etapa.criado_em} />
              <p className="whitespace-pre-wrap">{etapa.descricao}</p>
              <Galeria origem="etapas" id={etapa.id} />
            </li>
          ))}
        </ol>
      )}
      {(etapas.next || etapas.previous) && (
        <div className="flex flex-wrap gap-2">
          <Botao
            secundario
            disabled={!etapas.previous}
            onClick={() => paginar(page - 1)}
          >
            Anteriores
          </Botao>
          <Botao
            secundario
            disabled={!etapas.next}
            onClick={() => paginar(page + 1)}
          >
            Próximas
          </Botao>
        </div>
      )}
    </>
  );

  return (
    <article className="grid gap-4 wrap-anywhere">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold">{chamado.titulo}</h1>
        <span
          className={
            "rounded-full px-3 py-1 text-sm font-semibold " +
            cores[chamado.status]
          }
        >
          {situacoes[chamado.status]}
        </span>
        {chamado.publico && conta?.perfil === "cidadao" && conta.prefeitura && (
          <Acompanhamento
            conta={conta.id}
            municipio={conta.prefeitura.id}
            pk={pk}
          />
        )}
      </div>
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <section
          aria-label="Dados do chamado"
          className="grid gap-4 rounded-2xl border border-linha bg-superficie p-5 shadow-sm"
        >
          <p className="font-semibold text-acao">Protocolo #{chamado.id}</p>
          <p className="flex items-start gap-2 font-semibold">
            <MapPin aria-hidden className="shrink-0" />
            {[localizacao.endereco, localizacao.bairro, localizacao.cep]
              .filter(Boolean)
              .join(" · ")}
          </p>
          {localizacao.referencia && <p>{localizacao.referencia}</p>}
          <p className="whitespace-pre-wrap">{chamado.descricao}</p>
          <Galeria origem="chamados" id={chamado.id} />
          <div className="flex flex-wrap justify-between gap-2 border-t border-current/15 pt-3">
            <span>{chamado.categoria}</span>
            <DataHora valor={chamado.criado_em} />
          </div>
        </section>
        <section className="grid gap-4 rounded-2xl border border-linha bg-superficie p-5 shadow-sm">
          {chamado.publico ? (
            <Participacao pk={pk}>{andamento}</Participacao>
          ) : (
            <>
              <h2 className="text-lg font-bold">Andamento oficial</h2>
              {andamento}
            </>
          )}
        </section>
      </div>
    </article>
  );
}
