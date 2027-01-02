import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { components } from "@/compartilhado/api/contrato";
import { clientePrivado } from "@/modulos/sessao/sessao";
import { ErroApi } from "@/compartilhado/api/cliente";
export type Aviso = components["schemas"]["Aviso"];
function chave(conta: number, municipio: number) {
  return ["avisos", conta, municipio];
}
export function useAvisos(conta: number, municipio: number) {
  return useQuery({
    queryKey: chave(conta, municipio),
    gcTime: 0,
    queryFn: async ({ signal }) => {
      const cliente = clientePrivado();
      const itens = new Map<number, Aviso>();
      // O servidor não oferece filtro nem contagem de não lidas.
      for (let page = 1; ; page++) {
        const { data } = await cliente.GET("/api/v1/notificacoes/", {
          params: { query: { page, tamanho: 100 } },
          signal,
        });
        if (!data) throw new Error("Lista incompleta");
        for (const item of data.results) itens.set(item.id, item);
        if (!data.next) return [...itens.values()];
      }
    },
  });
}
export function useLeitura(conta: number, municipio: number) {
  const cache = useQueryClient();
  const queryKey = chave(conta, municipio);
  return useMutation({
    mutationFn: async (pk: number) => {
      const { data } = await clientePrivado().PATCH(
        "/api/v1/notificacoes/{pk}/",
        { params: { path: { pk } }, body: { lida: true } },
      );
      if (!data?.lida) throw new Error("Leitura sem confirmação");
      return data;
    },
    onSuccess: async (item) => {
      await cache.cancelQueries({ queryKey });
      cache.setQueryData<Aviso[]>(queryKey, (anteriores) =>
        anteriores?.map((a) => (a.id === item.id ? item : a)),
      );
    },
    onError: async (erro) => {
      if (erro instanceof ErroApi && [403, 404].includes(erro.status))
        await cache.invalidateQueries({ queryKey });
    },
  });
}
