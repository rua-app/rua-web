import "@testing-library/jest-dom/vitest";
import { afterEach, it, expect, vi } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Sino } from "@/modulos/notificacoes/Sino";
import { Notificacoes } from "./Notificacoes";
const api = vi.hoisted(() => ({ GET: vi.fn(), PATCH: vi.fn(), id: 1 }));
vi.mock("@/modulos/sessao/sessao", () => ({
  clientePrivado: () => api,
  useSessao: () => ({ conta: { id: api.id, prefeitura: { id: 2 } } }),
}));
const aviso = {
  id: 1,
  chamado_id: 42,
  mensagem: "Etapa publicada",
  lida: false,
  criado_em: "2026-12-31T13:10:00Z",
};
function abrir() {
  const cache = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const caixa = () => (
    <QueryClientProvider client={cache}>
      <MemoryRouter>
        <Sino conta={api.id} municipio={2} />
        <Notificacoes />
      </MemoryRouter>
    </QueryClientProvider>
  );
  const { rerender } = render(caixa());
  return () => rerender(caixa());
}
afterEach(() => {
  cleanup();
  vi.resetAllMocks();
  api.id = 1;
});
it("soma todas as páginas, preserva a leitura em falha e sincroniza com o sino", async () => {
  api.GET.mockImplementation(
    (
      _,
      {
        params: {
          query: { page },
        },
      },
    ) => ({
      data:
        page === 1
          ? {
              next: "2",
              results: [{ ...aviso, id: 2, lida: true, mensagem: "Concluído" }],
            }
          : { results: [aviso] },
    }),
  );
  api.PATCH.mockRejectedValueOnce(new Error("offline")).mockResolvedValue({
    data: { ...aviso, lida: true },
  });
  abrir();
  const usuario = userEvent.setup();
  await usuario.click(await screen.findByText("Não lidas 1"));
  expect(screen.queryByText("Concluído")).toBeNull();
  const lista = within(screen.getByRole("list"));
  expect(lista.getByRole("link")).toHaveAttribute(
    "href",
    "/cidadao/chamados/42",
  );
  await usuario.click(lista.getByText("Marcar como lida"));
  expect(await screen.findByRole("alert")).toBeVisible();
  expect(screen.getByLabelText("Notificações, 1 não lidas")).toBeVisible();
  await usuario.click(lista.getByText("Marcar como lida"));
  expect(
    await screen.findByText("Nenhuma notificação não lida."),
  ).toBeVisible();
  expect(api.PATCH).toHaveBeenCalledWith("/api/v1/notificacoes/{pk}/", {
    params: { path: { pk: 1 } },
    body: { lida: true },
  });
  expect(screen.getByLabelText("Notificações, 0 não lidas")).toBeVisible();
});
it("não conserva itens nem contador ao trocar de conta", async () => {
  api.GET.mockResolvedValueOnce({
    data: { results: [aviso] },
  }).mockResolvedValue({ data: { results: [] } });
  const mudar = abrir();
  expect(await screen.findByText("Não lidas 1")).toBeVisible();
  api.id = 8;
  mudar();
  expect(screen.queryByText("Não lidas 1")).toBeNull();
  expect(screen.queryAllByText(aviso.mensagem)).toHaveLength(0);
  expect(
    await screen.findByText("Nenhuma notificação recebida."),
  ).toBeVisible();
});
