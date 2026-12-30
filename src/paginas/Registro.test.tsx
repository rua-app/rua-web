import "@testing-library/jest-dom/vitest";
import { afterEach, it, vi, expect } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ErroApi } from "@/compartilhado/api/cliente";
import { Registro } from "./Registro";
const post = vi.hoisted(() => vi.fn());
vi.mock("@/modulos/sessao/sessao", () => ({
  useSessao: () => ({ conta: { prefeitura: { id: 1 } } }),
  clientePrivado: () => ({
    GET: async () => ({ data: { results: [{ id: 1, nome: "Obras" }] } }),
    POST: post,
  }),
}));
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  post.mockReset();
});
async function preencher() {
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
  render(
    <QueryClientProvider client={new QueryClient()}>
      <MemoryRouter>
        <Registro />
      </MemoryRouter>
    </QueryClientProvider>,
  );
  await screen.findByText("Obras");
  for (const [campo, value] of [
    ["Categoria", "1"],
    ["Título", "Pista"],
    ["Descrição", "Buraco"],
    ["Visibilidade", "privado"],
    ["Endereço ou trecho", "Rua A"],
  ])
    fireEvent.change(screen.getByLabelText(campo), { target: { value } });
  return screen.getByText("Enviar chamado");
}
it("envia uma vez sem GPS e confirma o protocolo", async () => {
  post.mockResolvedValue({ data: { id: 42 } });
  await userEvent.dblClick(await preencher());
  expect(await screen.findByText("Protocolo #42")).toBeVisible();
  expect(post).toHaveBeenCalledExactlyOnceWith("/api/v1/chamados/", {
    body: {
      titulo: "Pista",
      descricao: "Buraco",
      categoria_id: 1,
      publico: false,
      localizacao: { endereco: "Rua A" },
    },
  });
});
it("apresenta falta de cobertura e conserva os dados", async () => {
  post.mockRejectedValue(
    new ErroApi(400, "Inválido", { categoria_id: ["Sem atendimento."] }),
  );
  await userEvent.click(await preencher());
  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Sem atendimento.",
  );
  expect(screen.getByLabelText("Título")).toHaveValue("Pista");
});
it("impede reenvio após perda da resposta", async () => {
  post.mockRejectedValue(new TypeError());
  const botao = await preencher();
  await userEvent.click(botao);
  expect(await screen.findByRole("alert")).toHaveTextContent("Confira a lista");
  expect(botao).toBeDisabled();
});
