import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { clientePrivado } from "@/modulos/sessao/sessao";
import { Botao } from "@/compartilhado/interface/Botao";
import { Estado } from "@/compartilhado/interface/Estado";

export function Acompanhamento({
  conta,
  municipio,
  pk,
}: {
  conta: number;
  municipio: number;
  pk: number;
}) {
  const cache = useQueryClient();
  const chave = ["acompanhamento", conta, municipio, pk];
  const vinculo = useQuery({
    queryKey: chave,
    gcTime: 0,
    queryFn: async ({ signal }) => {
      const cliente = clientePrivado();
      // O detalhe não inclui a situação do vínculo.
      for (let page = 1; ; page++) {
        const { data } = await cliente.GET("/api/v1/chamados/", {
          params: { query: { acompanhados: true, page, tamanho: 100 } },
          signal,
        });
        if (!data) throw new Error("Consulta incompleta");
        if (data.results.some((c) => c.id === pk)) return true;
        if (!data.next) return false;
      }
    },
  });
  const alterar = useMutation({
    mutationFn: async (ativo: boolean) => {
      const rota = "/api/v1/chamados/{pk}/acompanhamento/";
      const opcoes = { params: { path: { pk } } };
      const cliente = clientePrivado();
      if (ativo) await cliente.PUT(rota, opcoes);
      else await cliente.DELETE(rota, opcoes);
    },
    onSuccess: async (_, ativo) => {
      await cache.cancelQueries({ queryKey: chave });
      if (cache.getQueryState(chave)) cache.setQueryData(chave, ativo);
      await cache.invalidateQueries({
        queryKey: ["pessoais", conta, municipio, "acompanho"],
      });
    },
  });
  if (vinculo.isPending)
    return <span role="status">Consultando acompanhamento…</span>;
  if (vinculo.isError)
    return (
      <Estado
        tipo="erro"
        mensagem="Não foi possível consultar o acompanhamento."
        tentarNovamente={() => void vinculo.refetch()}
      />
    );
  const Icone = vinculo.data ? BookmarkCheck : Bookmark;
  return (
    <div className="grid gap-2 sm:ml-auto">
      <Botao
        secundario={vinculo.data}
        disabled={vinculo.isFetching}
        pendente={alterar.isPending}
        onClick={() => alterar.mutate(!vinculo.data)}
      >
        {!alterar.isPending && <Icone size={19} aria-hidden />}
        {vinculo.data ? "Deixar de acompanhar" : "Acompanhar"}
      </Botao>
      {alterar.isError && (
        <p role="alert" className="text-sm text-erro">
          Não foi possível alterar o acompanhamento. Tente novamente.
        </p>
      )}
    </div>
  );
}
