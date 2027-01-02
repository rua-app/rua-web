import "@testing-library/jest-dom/vitest";
import { afterEach, expect, it, vi } from "vitest";
import { render, cleanup, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { Acompanhamento } from "@/modulos/chamados/Acompanhamento";
import { MeusChamados } from "./MeusChamados";
const cliente = vi.hoisted(() => ({
  GET: vi.fn(),
  PUT: vi.fn(),
  DELETE: vi.fn(),
}));
vi.mock("@/modulos/sessao/sessao", () => ({
  clientePrivado: () => cliente,
  useSessao: () => ({ conta: { id: 1, prefeitura: { id: 2 } } }),
}));
const proprio = {
  id: 7,
  titulo: "Praça da escola",
  categoria: "Iluminação",
  publico: true,
  status: "ABERTO",
  criado_em: "2026-12-31T15:00:00Z",
};
function abrir() {
  const cache = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={cache}>
      <MemoryRouter>
        <MeusChamados />
        <Acompanhamento conta={1} municipio={2} pk={7} />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}
afterEach(() => {
  cleanup();
  vi.resetAllMocks();
});
it("mantém a autoria ao seguir, recarregar, falhar e deixar de acompanhar", async () => {
  let seguindo = false;
  cliente.GET.mockImplementation((_, { params: { query } }) => {
    const results =
      query.meus || (query.acompanhados && seguindo) ? [proprio] : [];
    return { data: { results, count: results.length } };
  });
  cliente.PUT.mockImplementation(() => {
    seguindo = true;
  });
  cliente.DELETE.mockRejectedValueOnce(new Error("rede")).mockImplementation(
    () => {
      seguindo = false;
    },
  );
  const usuario = userEvent.setup();
  const tela = abrir();
  expect(await screen.findByText("Criei 1")).toBeVisible();
  await usuario.click(await screen.findByText("Acompanhar"));
  expect(cliente.PUT).toHaveBeenCalledWith(
    "/api/v1/chamados/{pk}/acompanhamento/",
    { params: { path: { pk: 7 } } },
  );
  expect(await screen.findByText("Acompanho 1")).toBeVisible();
  tela.unmount();
  abrir();
  await usuario.click(await screen.findByText("Acompanho 1"));
  expect(await screen.findByText(proprio.titulo)).toBeVisible();
  await usuario.click(await screen.findByText("Deixar de acompanhar"));
  expect(await screen.findByRole("alert")).toHaveTextContent("Tente novamente");
  expect(screen.getByText(proprio.titulo)).toBeVisible();
  await usuario.click(screen.getByText("Deixar de acompanhar"));
  expect(
    await screen.findByText("Você ainda não acompanha chamados."),
  ).toBeVisible();
  await usuario.click(screen.getByText("Criei 1"));
  expect(await screen.findByText(proprio.titulo)).toBeVisible();
});
it("procura o vínculo além da primeira página", async () => {
  cliente.GET.mockImplementation((_, { params: { query } }) => ({
    data: {
      results: query.page === 2 ? [proprio] : [],
      next: query.tamanho && query.page === 1 ? "proxima" : null,
    },
  }));
  abrir();
  expect(await screen.findByText("Deixar de acompanhar")).toBeVisible();
});
it("preserva o estado ao falhar na ativação", async () => {
  cliente.GET.mockResolvedValue({ data: { results: [] } });
  cliente.PUT.mockRejectedValue(new Error("offline"));
  abrir();
  await userEvent.setup().click(await screen.findByText("Acompanhar"));
  expect(await screen.findByRole("alert")).toHaveTextContent("Tente novamente");
  expect(screen.getByText("Acompanhar")).toBeEnabled();
});
