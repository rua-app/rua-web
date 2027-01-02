import "@testing-library/jest-dom/vitest";
import { afterEach, it, expect, vi } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import userEvent from "@testing-library/user-event";
import { Mapa } from "./Mapa";

const { obter, conta } = vi.hoisted(() => ({
  obter: vi.fn(),
  conta: { id: 1, prefeitura: { id: 2 } },
}));
vi.mock("@/modulos/sessao/sessao", () => ({
  useSessao: () => ({ conta }),
  clientePrivado: () => ({ GET: obter }),
}));
vi.mock("@/modulos/mapa/MapaInterativo", () => ({
  default: ({ falhar }: { falhar: () => void }) => (
    <button onClick={falhar}>Falha do provedor</button>
  ),
}));
const ponto = {
  id: 5,
  latitude: -3,
  longitude: -39,
  categoria: "Pavimentação",
  status: "ABERTO",
};
afterEach(() => {
  cleanup();
  obter.mockReset();
  conta.prefeitura.id = 2;
});
function abrir() {
  const cliente = new QueryClient();
  const pagina = () => (
    <MemoryRouter>
      <QueryClientProvider client={cliente}>
        <Mapa />
      </QueryClientProvider>
    </MemoryRouter>
  );
  const { rerender } = render(pagina());
  return () => rerender(pagina());
}
it("não cria marcadores sem coordenadas", async () => {
  obter.mockResolvedValue({
    data: { results: [{ ...ponto, latitude: null }] },
  });
  abrir();
  expect(await screen.findByText(/Nenhum chamado/)).toBeVisible();
  expect(screen.queryByText("Carregar mapa")).toBeNull();
});
it("preserva consulta por teclado se o provedor falhar e limpa a seleção ao mudar de residência", async () => {
  const usuario = userEvent.setup();
  obter
    .mockResolvedValueOnce({ data: { results: [ponto] } })
    .mockResolvedValueOnce({ data: { results: [] } });
  const atualizar = abrir();
  await usuario.click(await screen.findByText("Carregar mapa"));
  await usuario.click(await screen.findByText("Falha do provedor"));
  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Mapa indisponível",
  );
  screen.getByRole("button", { name: /Pavimentação/ }).focus();
  await usuario.keyboard("{Enter}");
  expect(screen.getByText("Ver andamento")).toHaveAttribute(
    "href",
    "/cidadao/chamados/5",
  );
  conta.prefeitura.id = 3;
  atualizar();
  expect(await screen.findByText(/Nenhum chamado/)).toBeVisible();
  expect(screen.queryByText("Ver andamento")).toBeNull();
});
