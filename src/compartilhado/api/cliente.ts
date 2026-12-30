import criarCliente from "openapi-fetch";
import type { paths } from "./contrato";

export class ErroApi extends Error {
  constructor(
    readonly status: number,
    mensagem: string,
    readonly campos?: unknown,
  ) {
    super(mensagem);
    this.name = "ErroApi";
  }
}

export function criarClienteApi(
  endereco: string = import.meta.env.VITE_API_URL || "/api/v1/",
  origem = window.location.origin,
  enviar: (requisicao: Request) => Promise<Response> = (requisicao) =>
    fetch(requisicao),
) {
  const base = new URL(endereco, origem);
  if (
    !/^https?:$/.test(base.protocol) ||
    !/\/api\/v1\/?$/.test(base.pathname) ||
    base.search ||
    base.hash ||
    base.username ||
    base.password
  ) {
    throw new Error(
      "VITE_API_URL deve indicar a base HTTP da API em /api/v1/.",
    );
  }
  const cliente = criarCliente<paths>({
    fetch: enviar,
    baseUrl: base.href.replace(/\/api\/v1\/?$/, ""),
  });
  cliente.use({
    async onResponse({ response }) {
      if (response.ok) return;
      const dados: unknown = await response.json().catch((erro: unknown) => {
        if (erro instanceof SyntaxError) return null;
        throw erro;
      });
      if (
        dados &&
        typeof dados === "object" &&
        "erro" in dados &&
        typeof dados.erro === "string"
      ) {
        throw new ErroApi(
          response.status,
          dados.erro,
          "campos" in dados ? dados.campos : undefined,
        );
      }
      throw new ErroApi(
        response.status,
        "Não foi possível concluir a solicitação.",
      );
    },
  });
  return cliente;
}

export const api = criarClienteApi(
  undefined,
  globalThis.location?.origin ?? "http://localhost",
);
