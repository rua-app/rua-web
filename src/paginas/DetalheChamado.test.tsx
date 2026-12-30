import "@testing-library/jest-dom/vitest";
import { afterEach, it, expect, vi } from "vitest";
import { render, screen, cleanup, act } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { ErroApi } from "@/compartilhado/api/cliente";
import { DetalheChamado } from "./DetalheChamado";
const obter = vi.hoisted(() => vi.fn());
vi.mock("@/modulos/sessao/sessao", () => ({
  clientePrivado: () => ({ GET: obter }),
  useSessao: () => ({ conta: { id: 1 } }),
}));
function abrir(etapas: string[]) {
  const criado_em = "2026-01-01T12:00:00Z";
  obter
    .mockResolvedValueOnce({
      data: {
        id: 7,
        criado_em,
        titulo: "Título restrito",
        descricao: "Descrição restrita",
        status: "ABERTO",
        localizacao: { endereco: "Rua Alfa" },
      },
    })
    .mockResolvedValueOnce({
      data: {
        results: etapas.map((descricao, id) => ({
          id,
          descricao,
          criado_em,
          orgao: "Obras",
        })),
      },
    });
  const cliente = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  render(
    <QueryClientProvider client={cliente}>
      <MemoryRouter initialEntries={["/cidadao/chamados/7"]}>
        <Routes>
          <Route path="/cidadao/chamados/:id" element={<DetalheChamado />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
  return cliente;
}
afterEach(() => {
  cleanup();
  obter.mockReset();
});
it("abre por link direto sem inventar eventos", async () => {
  abrir([]);
  expect(await screen.findByText("Nenhuma etapa publicada.")).toBeVisible();
  expect(screen.getByText("Protocolo #7")).toBeVisible();
  expect(screen.queryByRole("listitem")).toBeNull();
});
it("respeita a ordem do servidor e oculta o conteúdo após perda de acesso", async () => {
  const cliente = abrir(["Vistoria", "Reparo"]);
  const eventos = await screen.findAllByRole("listitem");
  expect(eventos[0]).toHaveTextContent("Vistoria");
  expect(eventos[1]).toHaveTextContent("Reparo");
  obter.mockRejectedValueOnce(new ErroApi(404, "Indisponível"));
  await act(async () => {
    await cliente.invalidateQueries();
  });
  expect(await screen.findByText("Chamado indisponível.")).toBeVisible();
  expect(screen.queryByText(/restrit/)).toBeNull();
  expect(screen.queryByText("Rua Alfa")).toBeNull();
});
