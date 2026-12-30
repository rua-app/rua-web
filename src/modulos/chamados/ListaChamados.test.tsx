import "@testing-library/jest-dom/vitest";
import { MemoryRouter } from "react-router";
import { afterEach, it, expect, vi } from "vitest";
import { render, screen, cleanup, act } from "@testing-library/react";
import { lerFiltros } from "./filtros";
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
      <MemoryRouter>
        <ListaChamados contaId={1} municipioId={municipioId} />
      </MemoryRouter>
    </QueryClientProvider>
  );
  const { rerender } = render(lista(2));
  return () => rerender(lista(3));
}
afterEach(() => {
  cleanup();
  obter.mockReset();
});
it.each([
  "page=0",
  "categoria=-2",
  "status=TODOS",
  "inicio=2026-08-20&fim=2026-08-10",
  "fim=9999-12-31",
  "page=2&page=3",
])("rejeita %s", (busca) => {
  expect(lerFiltros(new URLSearchParams(busca))).toBeNull();
});
it("ignora a resposta atrasada da primeira consulta", async () => {
  let concluir!: (valor: unknown) => void;
  const primeira = new Promise((resolve) => {
    concluir = resolve;
  });
  obter
    .mockReturnValueOnce(primeira)
    .mockResolvedValueOnce({ data: { results: [] } });
  const cliente = new QueryClient();
  const lista = (page: number) => (
    <QueryClientProvider client={cliente}>
      <MemoryRouter>
        <ListaChamados filtros={{ page }} contaId={1} municipioId={1} />
      </MemoryRouter>
    </QueryClientProvider>
  );
  const { rerender } = render(lista(1));
  rerender(lista(2));
  expect(await screen.findByText("Nenhum chamado encontrado.")).toBeVisible();
  await act(async () => concluir({ data: { results: [chamado] } }));
  expect(screen.queryByText(chamado.titulo)).toBeNull();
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
