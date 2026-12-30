import { ErroApi } from "@/compartilhado/api/cliente";
import type { components } from "@/compartilhado/api/contrato";
import { clientePrivado } from "@/modulos/sessao/sessao";
import type { QueryClient } from "@tanstack/react-query";

export type Imagem = components["schemas"]["Imagem"];
export type Origem = "chamados" | "etapas";
export type Foto = {
  arquivo: File;
  motivo?: string;
  resultado?: "enviada" | "recusada" | "incerto" | "repetir";
};
export function validar(arquivo: File) {
  if (!["image/jpeg", "image/png"].includes(arquivo.type))
    return "Use uma foto JPEG ou PNG.";
  if (!arquivo.size) return "Arquivo vazio.";
  if (arquivo.size > 5 * 1024 * 1024) return "O arquivo excede 5 MiB.";
}
export async function enviarFotos(
  fotos: Foto[],
  origem: Origem,
  id: number,
  consultas: QueryClient,
  signal: AbortSignal,
) {
  const cliente = clientePrivado();
  const resultados = [...fotos];
  for (const [indice, foto] of fotos.entries()) {
    if (foto.resultado && foto.resultado !== "repetir") continue;
    signal.throwIfAborted();
    try {
      const { data } = await cliente.POST(`/api/v1/${origem}/{pk}/imagens/`, {
        params: { path: { pk: id } },
        body: { arquivo: foto.arquivo },
        signal,
        bodySerializer: ({ arquivo }) => {
          const dados = new FormData();
          dados.append("arquivo", arquivo, foto.arquivo.name);
          return dados;
        },
      });
      if (!data) throw new Error();
      signal.throwIfAborted();
      consultas.setQueryData<Imagem[]>(
        ["anexos", origem, id],
        (anteriores = []) => [...anteriores, data],
      );
      resultados[indice] = { arquivo: foto.arquivo, resultado: "enviada" };
    } catch (e) {
      signal.throwIfAborted();
      const falha = e instanceof ErroApi ? e : undefined;
      const detalhe =
        falha?.campos &&
        typeof falha.campos === "object" &&
        "arquivo" in falha.campos
          ? String(falha.campos.arquivo)
          : undefined;
      if (falha && [400, 403, 404, 415].includes(falha.status))
        resultados[indice] = {
          ...foto,
          resultado: "recusada",
          motivo: detalhe || falha.message,
        };
      else if (
        falha &&
        [429, 503].includes(falha.status) &&
        falha.message !== "Não foi possível concluir a solicitação."
      )
        resultados[indice] = {
          ...foto,
          resultado: "repetir",
          motivo: falha.message,
        };
      else
        resultados[indice] = {
          ...foto,
          resultado: "incerto",
          motivo: "Envio não confirmado. Evite repetir para não duplicar.",
        };
    }
  }
  return resultados;
}
