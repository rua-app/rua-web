import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { MessageCircle, Send } from "lucide-react";
import { ErroApi } from "@/compartilhado/api/cliente";
import { Estado } from "@/compartilhado/interface/Estado";
import { Botao } from "@/compartilhado/interface/Botao";
import { clientePrivado, useSessao } from "@/modulos/sessao/sessao";

const rota = "/api/v1/chamados/{pk}/comentarios/";
const tamanho = 20;
const dataHora = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "medium",
  timeStyle: "short",
});
function semAcesso(erro: unknown) {
  return erro instanceof ErroApi && [403, 404].includes(erro.status);
}
export function Participacao({
  pk,
  children,
}: {
  pk: number;
  children: ReactNode;
}) {
  const { conta } = useSessao();
  const [aberta, abrir] = useState(false);
  const [texto, escrever] = useState("");
  const [page, paginar] = useState(1);
  const bloqueado = useRef(false);
  const cache = useQueryClient();
  const chave = ["comentarios", conta?.id, conta?.prefeitura?.id, pk];
  const lista = useQuery({
    queryKey: [...chave, page],
    gcTime: 0,
    queryFn: async ({ signal }) => {
      const { data } = await clientePrivado().GET(rota, {
        params: { path: { pk }, query: { page, tamanho } },
        signal,
      });
      if (!data) throw new Error("Lista indisponível");
      return data;
    },
  });
  const envio = useMutation({
    mutationFn: async (texto: string) => {
      const { data } = await clientePrivado().POST(rota, {
        params: { path: { pk } },
        body: { texto },
      });
      if (!data) throw new Error("Envio sem confirmação");
      return data;
    },
    onError: () => {
      bloqueado.current = false;
    },
    onSuccess: async () => {
      escrever("");
      // O backend ordena do comentário mais antigo para o mais recente.
      const ultima = Math.floor((lista.data?.count ?? 0) / tamanho) + 1;
      paginar(ultima);
      await cache.invalidateQueries({ queryKey: chave });
    },
  });
  const negado = semAcesso(envio.error) || semAcesso(lista.error);
  function publicar(evento: FormEvent) {
    evento.preventDefault();
    if (
      texto.trim() &&
      !bloqueado.current &&
      !envio.isPending &&
      !negado &&
      conta?.perfil === "cidadao"
    ) {
      bloqueado.current = true;
      envio.mutate(texto.trim());
    }
  }
  const aba =
    "py-3 border-b-2 border-transparent text-suave aria-pressed:border-acao aria-pressed:text-acao font-semibold text-sm";
  return (
    <>
      <div
        className="flex flex-wrap gap-x-4 border-b border-linha"
        role="group"
        aria-label="Detalhes do chamado"
      >
        <button
          className={aba}
          aria-pressed={!aberta}
          onClick={() => abrir(false)}
        >
          Andamento oficial
        </button>
        <button
          className={aba}
          aria-pressed={aberta}
          onClick={() => abrir(true)}
        >
          Comentários{!negado && lista.data && " (" + lista.data.count + ")"}
        </button>
      </div>
      {!aberta ? (
        children
      ) : negado ? (
        <Estado
          tipo="erro"
          mensagem="Comentários indisponíveis para esta conta."
        />
      ) : lista.isPending ? (
        <Estado tipo="carregando" mensagem="Carregando comentários…" />
      ) : lista.isError ? (
        <Estado
          tipo="erro"
          mensagem="Não foi possível buscar os comentários."
          tentarNovamente={() => void lista.refetch()}
        />
      ) : (
        <>
          {lista.data.results.length ? (
            <ol
              className="divide-y divide-linha"
              aria-label="Comentários públicos"
            >
              {lista.data.results.map((c) => (
                <li
                  key={c.id}
                  className="flex items-start gap-3 py-4 first:pt-1"
                >
                  <span className="grid shrink-0 size-9 place-items-center rounded-full bg-blue-50 text-acao">
                    <MessageCircle aria-hidden size={18} />
                  </span>
                  <div className="grid gap-1 min-w-0">
                    <time className="text-sm text-suave" dateTime={c.criado_em}>
                      {dataHora.format(new Date(c.criado_em))}
                    </time>
                    <p className="whitespace-pre-wrap wrap-anywhere">
                      {c.texto}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <p>Nenhum comentário publicado.</p>
          )}
          {(lista.data.previous || lista.data.next) && (
            <div className="flex flex-wrap gap-3">
              <Botao
                secundario
                disabled={envio.isPending || !lista.data.previous}
                onClick={() => paginar(page - 1)}
              >
                Anteriores
              </Botao>
              <Botao
                secundario
                disabled={envio.isPending || !lista.data.next}
                onClick={() => paginar(page + 1)}
              >
                Próximos
              </Botao>
            </div>
          )}
          {conta?.perfil === "cidadao" && (
            <form
              onSubmit={publicar}
              className="grid gap-4 border-t border-linha pt-5"
            >
              <label className="grid gap-3 text-sm font-bold">
                Comentário público
                <textarea
                  className="min-h-28 w-full rounded-2xl border border-linha p-4 text-base font-normal placeholder:text-suave"
                  required
                  placeholder="Acrescente uma informação sobre o local…"
                  value={texto}
                  disabled={envio.isPending}
                  onChange={(e) => {
                    if (envio.isPending) return;
                    bloqueado.current = false;
                    escrever(e.target.value);
                    envio.reset();
                  }}
                />
              </label>
              <Botao
                type="submit"
                className="lg:justify-self-end"
                disabled={!texto.trim()}
                pendente={envio.isPending}
              >
                {!envio.isPending && <Send aria-hidden size={18} />}Publicar
                comentário
              </Botao>
              {envio.isError && (
                <p role="alert" className="text-erro">
                  Envio sem confirmação. Confira os comentários antes de tentar
                  novamente.
                </p>
              )}
              {envio.isSuccess && <p role="status">Comentário publicado.</p>}
            </form>
          )}
        </>
      )}
    </>
  );
}
