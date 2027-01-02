import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import { ArrowRight, Bell, CheckCheck } from "lucide-react";
import { useSessao } from "@/modulos/sessao/sessao";
import { useAvisos, useLeitura } from "@/modulos/notificacoes/avisos";
import { Botao } from "@/compartilhado/interface/Botao";
import { Estado } from "@/compartilhado/interface/Estado";

const dataHora = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeStyle: "short",
});
export function Notificacoes() {
  const { conta } = useSessao();
  if (!conta?.prefeitura)
    return (
      <Estado tipo="vazio" mensagem="Município de residência indisponível." />
    );
  return (
    <Caixa
      key={conta.id + "-" + conta.prefeitura.id}
      conta={conta.id}
      municipio={conta.prefeitura.id}
    />
  );
}
function Caixa({ conta, municipio }: { conta: number; municipio: number }) {
  const [params, definir] = useSearchParams();
  const [selecao, selecionar] = useState<number>();
  const lista = useAvisos(conta, municipio);
  const leitura = useLeitura(conta, municipio);
  const filtro = params.get("filtro") === "pendentes";
  const pendentes = lista.data?.filter((a) => !a.lida) ?? [];
  const itens = (filtro ? pendentes : lista.data) ?? [];
  const atual = itens.find((a) => a.id === selecao) ?? itens[0];
  function filtrar(ativo: boolean) {
    selecionar(undefined);
    definir(ativo ? { filtro: "pendentes" } : {});
  }
  const acao = atual && (
    <div className="grid gap-3">
      {!atual.lida && (
        <Botao
          secundario
          pendente={leitura.isPending}
          onClick={() => leitura.mutate(atual.id)}
        >
          <CheckCheck aria-hidden size={18} />
          Marcar como lida
        </Botao>
      )}
      <Link
        className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-acao p-3 text-sm font-semibold text-white hover:underline"
        state={{ origem: "notificacoes" }}
        to={"/cidadao/chamados/" + atual.chamado_id}
      >
        <ArrowRight aria-hidden size={18} />
        Ver andamento oficial
      </Link>
    </div>
  );
  const aba =
    "py-3 text-sm font-bold text-suave border-b-2 border-transparent aria-pressed:border-acao aria-pressed:text-acao";
  return (
    <>
      <h1 className="text-2xl font-bold lg:text-3xl">Notificações</h1>
      <p className="hidden text-suave mt-2 lg:block">
        Atualizações dos seus chamados e dos que você acompanha.
      </p>
      <div className="mt-4 grid gap-6 items-start lg:mt-7 lg:grid-cols-[1.2fr_1fr]">
        <section className="lg:rounded-3xl lg:border lg:border-linha lg:p-5 lg:shadow-sm">
          <div className="flex gap-6 mb-4">
            <button
              aria-pressed={!filtro}
              className={aba}
              onClick={() => filtrar(false)}
            >
              Todas
            </button>
            <button
              aria-pressed={filtro}
              className={aba}
              onClick={() => filtrar(true)}
            >
              Não lidas {lista.isSuccess && pendentes.length}
            </button>
          </div>
          {leitura.isError && (
            <p role="alert" className="mb-4 text-erro">
              Não foi possível confirmar a leitura. Confira a lista e tente
              novamente.
            </p>
          )}
          {lista.isPending ? (
            <Estado tipo="carregando" mensagem="Buscando notificações…" />
          ) : lista.isError ? (
            <Estado
              tipo="erro"
              mensagem="Não foi possível consultar sua caixa."
              tentarNovamente={() => void lista.refetch()}
            />
          ) : !itens.length ? (
            <Estado
              tipo="vazio"
              mensagem={
                filtro
                  ? "Nenhuma notificação não lida."
                  : "Nenhuma notificação recebida."
              }
            />
          ) : (
            <ul className="grid gap-3">
              {itens.map((item) => (
                <li
                  key={item.id}
                  className={
                    item.lida
                      ? "rounded-2xl border border-linha"
                      : "rounded-2xl border border-blue-50 bg-blue-50"
                  }
                >
                  <button
                    className="flex w-full items-start gap-3 rounded-2xl p-3 text-left lg:p-4 lg:aria-pressed:ring-2 lg:aria-pressed:ring-acao"
                    aria-pressed={item === atual}
                    onClick={() => selecionar(item.id)}
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white text-acao">
                      <Bell aria-hidden size={18} />
                    </span>
                    <span className="grid flex-1 gap-2 text-sm wrap-anywhere">
                      <strong>{item.mensagem}</strong>
                      <span className="flex flex-wrap justify-between gap-2 text-xs text-suave">
                        <span>#{item.chamado_id}</span>
                        <time dateTime={item.criado_em}>
                          {dataHora.format(new Date(item.criado_em))}
                        </time>
                      </span>
                    </span>
                    {!item.lida && (
                      <span className="mt-1.5 size-2 shrink-0 rounded-full bg-acao">
                        <span className="sr-only">Não lida</span>
                      </span>
                    )}
                  </button>
                  {item === atual && (
                    <div className="p-3 pt-0 lg:hidden">{acao}</div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
        {lista.isSuccess && atual && (
          <aside className="hidden lg:grid gap-6 border border-linha p-6 rounded-3xl shadow-sm">
            <p className="flex items-center gap-2 text-sm font-bold text-acao">
              <Bell aria-hidden size={18} />
              Chamado #{atual.chamado_id}
            </p>
            <h2 className="text-2xl font-bold wrap-anywhere">
              {atual.mensagem}
            </h2>
            <time dateTime={atual.criado_em} className="text-suave">
              {dataHora.format(new Date(atual.criado_em))}
            </time>
            {acao}
          </aside>
        )}
      </div>
    </>
  );
}
