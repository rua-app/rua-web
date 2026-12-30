import "@testing-library/jest-dom/vitest";
import { afterEach, it, expect, vi } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { CartaoChamado, type Resumo } from "./CartaoChamado";
import { ListaChamados } from "./ListaChamados";
const obter = vi.hoisted(() => vi.fn());
vi.mock("@/modulos/sessao/sessao", () => ({
  clientePrivado: () => ({ GET: obter }),
}));
const chamado: Resumo = {
  id: 12,
  titulo: "Via danificada",
  categoria: "Pavimentação",
  status: "EM_ANALISE",
  criado_em: "2026-12-01T12:00:00Z",
  categoria_id: 1,
  secretaria_id: 2,
  publico: true,
};
function abrir() {
  const cliente = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const lista = (municipioId: number) => (
    <QueryClientProvider client={cliente}>
      <ListaChamados contaId={1} municipioId={municipioId} />
    </QueryClientProvider>
  );
  const { rerender } = render(lista(2));
  return () => rerender(lista(3));
}
afterEach(() => {
  cleanup();
  obter.mockReset();
});
it("isola residências e não conserva cartões da cidade anterior", async () => {
  obter
    .mockResolvedValueOnce({ data: { results: [chamado] } })
    .mockResolvedValueOnce({ data: { results: [] } });
  const mudar = abrir();
  expect(screen.getByRole("status")).toHaveTextContent("Buscando");
  expect(await screen.findByText(chamado.titulo)).toBeVisible();
  expect(screen.queryByRole("presentation")).toBeNull();
  mudar();
  expect(screen.queryByText(chamado.titulo)).toBeNull();
  expect(await screen.findByText(/Nenhum chamado/)).toBeVisible();
});
it("permite tentar novamente", async () => {
  obter
    .mockRejectedValueOnce(new Error())
    .mockResolvedValueOnce({ data: { results: [chamado] } });
  abrir();
  await userEvent.click(
    await screen.findByRole("button", { name: "Tentar novamente" }),
  );
  expect(await screen.findByText(chamado.titulo)).toBeVisible();
});
it("renderiza imagem disponível sem alterar a identificação", () => {
  render(<CartaoChamado chamado={chamado} imagem="blob:imagem" />);
  expect(screen.getByRole("presentation")).toHaveAttribute(
    "src",
    "blob:imagem",
  );
  expect(screen.getByText("#12")).toBeVisible();
});
