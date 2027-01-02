import "@testing-library/jest-dom/vitest";
import { afterEach, it, expect, vi } from "vitest";
import { cleanup, render, screen, fireEvent } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import userEvent from "@testing-library/user-event";
import { ErroApi } from "@/compartilhado/api/cliente";
import { Participacao } from "./Comentarios";
const cliente = vi.hoisted(() => ({
  GET: vi.fn(),
  POST: vi.fn(),
  perfil: "cidadao",
}));
vi.mock("@/modulos/sessao/sessao", () => ({
  useSessao: () => ({ conta: { id: 1, perfil: cliente.perfil } }),
  clientePrivado: () => cliente,
}));
afterEach(() => {
  cleanup();
  vi.resetAllMocks();
  cliente.perfil = "cidadao";
});
const comentario = {
  id: 1,
  texto: "A rua está interditada.",
  criado_em: "2026-01-01T10:00:00Z",
};
async function abrir() {
  const cache = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  render(
    <QueryClientProvider client={cache}>
      <Participacao pk={7}>Etapas</Participacao>
    </QueryClientProvider>,
  );
  await userEvent
    .setup()
    .click(screen.getByRole("button", { name: /Comentários/ }));
}
it("recusa espaços, não expõe imagens e publica texto longo uma vez", async () => {
  const texto = "x".repeat(4096);
  const data = { ...comentario, texto };
  cliente.GET.mockResolvedValueOnce({
    data: { count: 0, results: [] },
  }).mockResolvedValue({ data: { count: 1, results: [data] } });
  cliente.POST.mockResolvedValue({ data });
  await abrir();
  expect(document.querySelector('input[type="file"]')).toBeNull();
  const campo = await screen.findByLabelText("Comentário público");
  fireEvent.change(campo, { target: { value: "   " } });
  const botao = screen.getByText("Publicar comentário");
  expect(botao).toBeDisabled();
  fireEvent.change(campo, { target: { value: texto } });
  const formulario = botao.closest("form")!;
  fireEvent.submit(formulario);
  fireEvent.submit(formulario);
  expect(await screen.findByText("Comentário publicado.")).toBeVisible();
  expect(cliente.POST).toHaveBeenCalledTimes(1);
  expect(cliente.POST).toHaveBeenCalledWith(
    "/api/v1/chamados/{pk}/comentarios/",
    { params: { path: { pk: 7 } }, body: { texto } },
  );
  expect(screen.getAllByText(texto)).toHaveLength(1);
  expect(campo).toHaveValue("");
});
it("retira a lista e o formulário ao perder acesso durante a publicação", async () => {
  cliente.GET.mockResolvedValue({ data: { count: 1, results: [comentario] } });
  cliente.POST.mockRejectedValue(new ErroApi(404, "indisponível"));
  await abrir();
  const campo = await screen.findByLabelText("Comentário público");
  fireEvent.change(campo, { target: { value: "Atualização" } });
  await userEvent.setup().click(screen.getByText("Publicar comentário"));
  expect(
    await screen.findByText("Comentários indisponíveis para esta conta."),
  ).toBeVisible();
  expect(screen.queryByText(comentario.texto)).toBeNull();
  expect(screen.queryByRole("textbox")).toBeNull();
});
it("pagina para leitura institucional sem mostrar autoria nem formulário", async () => {
  cliente.perfil = "secretaria";
  cliente.GET.mockResolvedValueOnce({
    data: {
      count: 21,
      next: "2",
      results: [{ ...comentario, autor: "Privado" }],
    },
  }).mockResolvedValue({
    data: {
      count: 21,
      previous: "1",
      results: [{ ...comentario, texto: "Novo comentário" }],
    },
  });
  await abrir();
  expect(await screen.findByText(comentario.texto)).toBeVisible();
  expect(screen.queryByText("Privado")).toBeNull();
  expect(screen.queryByRole("textbox")).toBeNull();
  await userEvent.setup().click(screen.getByText("Próximos"));
  expect(await screen.findByText("Novo comentário")).toBeVisible();
});
