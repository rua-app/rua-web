import { useSyncExternalStore } from "react";
import { QueryClient } from "@tanstack/react-query";
import { api, criarClienteApi, ErroApi } from "@/compartilhado/api/cliente";
import type { components } from "@/compartilhado/api/contrato";

type Tokens = components["schemas"]["Tokens"];
export type Conta = components["schemas"]["Conta"];
export const consultas = new QueryClient({
  defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
});
const chave = "rua.sessao";
const ouvintes = new Set<() => void>();
let estado: { conta?: Conta; carregando?: boolean; aviso?: string } = {};
function publicar(novo: typeof estado) {
  estado = novo;
  ouvintes.forEach((ouvir) => ouvir());
}
function assinar(ouvir: () => void) {
  ouvintes.add(ouvir);
  return () => {
    ouvintes.delete(ouvir);
  };
}
export function useSessao() {
  return useSyncExternalStore(assinar, () => estado);
}

export async function atualizarPerfil(body: components["schemas"]["Edicao"]) {
  const sessao = atual;
  const anterior = estado.conta;
  const { data } = await clientePrivado().PATCH("/api/v1/contas/eu/", { body });
  if (!data || atual !== sessao || anterior?.id !== data.id)
    throw new Error("Sessão alterada");
  const mudou = anterior.prefeitura?.id !== data.prefeitura?.id;
  if (mudou) consultas.clear();
  publicar({ conta: data });
  return mudou;
}

function guardar(tokens?: Tokens) {
  try {
    if (tokens) sessionStorage.setItem(chave, JSON.stringify(tokens));
    else sessionStorage.removeItem(chave);
  } catch {
    /* Sem armazenamento, a sessão dura até recarregar. */
  }
}

function novaSessao(inicial: Tokens) {
  let tokens = inicial;
  let renovando: Promise<void> | undefined;
  const fim = new AbortController();
  async function renovar() {
    const { data } = await api.POST("/api/v1/autenticacao/renovar/", {
      body: { renovacao: tokens.renovacao },
    });
    if (!data) throw new Error("Renovação indisponível");
    tokens = data;
    if (!fim.signal.aborted) guardar(tokens);
  }
  async function enviar(requisicao: Request) {
    const anterior = tokens.acesso;
    const sinal = AbortSignal.any([fim.signal, requisicao.signal]);
    function executar() {
      const copia = requisicao.clone();
      copia.headers.set("Authorization", "Bearer " + tokens.acesso);
      return fetch(copia, { signal: sinal });
    }
    const resposta = await executar();
    if (resposta.status !== 401) return resposta;
    if (anterior === tokens.acesso) {
      renovando ??= renovar().finally(() => {
        renovando = undefined;
      });
      try {
        await renovando;
      } catch (erro) {
        if (!fim.signal.aborted) limpar("Sessão expirada. Entre novamente.");
        throw erro;
      }
    }
    sinal.throwIfAborted();
    const repetida = await executar();
    if (repetida.status === 401 && !fim.signal.aborted)
      limpar("Sessão expirada. Entre novamente.");
    return repetida;
  }
  return {
    cliente: criarClienteApi(undefined, window.location.origin, enviar),
    persistir: () => guardar(tokens),
    cancelar: () => fim.abort(),
    async revogar() {
      await renovando;
      await api.POST("/api/v1/autenticacao/sair/", {
        body: { renovacao: tokens.renovacao },
      });
    },
  };
}
let atual: ReturnType<typeof novaSessao> | undefined;
function limpar(aviso?: string) {
  atual?.cancelar();
  atual = undefined;
  guardar();
  consultas.clear();
  publicar({ aviso });
}
export function clientePrivado() {
  if (!atual) throw new Error("Entre para continuar.");
  return atual.cliente;
}
export async function iniciar(tokens: Tokens) {
  limpar();
  const sessao = novaSessao(tokens);
  atual = sessao;
  publicar({ carregando: true });
  try {
    const { data } = await sessao.cliente.GET("/api/v1/contas/eu/");
    if (!data) throw new Error("Perfil indisponível");
    if (atual === sessao) {
      sessao.persistir();
      publicar({ conta: data });
    }
  } catch (erro) {
    if (atual === sessao)
      limpar(
        erro instanceof ErroApi && erro.status === 401
          ? "Sessão expirada. Entre novamente."
          : "Não foi possível consultar a conta. Entre novamente.",
      );
  }
}
export async function entrar(email: string, senha: string) {
  const { data } = await api.POST("/api/v1/autenticacao/entrar/", {
    body: { email, senha },
  });
  if (!data) throw new Error("Resposta indisponível");
  await iniciar(data);
}
export async function sair() {
  const anterior = atual;
  limpar();
  try {
    await anterior?.revogar();
  } catch {
    if (!atual)
      publicar({
        aviso:
          "Você saiu neste dispositivo. Não foi possível confirmar a revogação no servidor.",
      });
  }
}
export function restaurar() {
  if (atual) return;
  try {
    const salvo = JSON.parse(sessionStorage.getItem(chave) ?? "null");
    if (
      typeof salvo?.acesso === "string" &&
      typeof salvo?.renovacao === "string"
    )
      return iniciar(salvo);
  } catch {
    guardar();
  }
}
