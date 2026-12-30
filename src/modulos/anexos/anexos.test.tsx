import "@testing-library/jest-dom/vitest";
import { afterEach, it, vi, expect } from "vitest";
import { render, cleanup, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ErroApi } from "@/compartilhado/api/cliente";
import { enviarFotos, validar } from "./anexos";
import { SeletorFotos, useFotos } from "./SeletorFotos";
import { Galeria } from "./Galeria";
const { POST, GET } = vi.hoisted(() => ({ POST: vi.fn(), GET: vi.fn() }));
vi.mock("@/modulos/sessao/sessao", () => ({
  clientePrivado: () => ({ POST, GET }),
}));
const arquivo = new File(["abc"], "foto.jpg", { type: "image/jpeg" });
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.resetAllMocks();
});
it("rejeita tipo e tamanho inválidos", () => {
  expect(validar(new File(["abc"], "x.gif", { type: "image/gif" }))).toMatch(
    /JPEG/,
  );
  expect(
    validar(
      new File([new Uint8Array(5242881)], "x.png", { type: "image/png" }),
    ),
  ).toMatch(/5 MiB/);
});
it("libera a URL temporária ao remover a foto", async () => {
  const revogar = vi.fn();
  vi.stubGlobal("URL", {
    createObjectURL: () => "blob:foto",
    revokeObjectURL: revogar,
  });
  function Fotos() {
    return <SeletorFotos controle={useFotos()} />;
  }
  render(
    <QueryClientProvider client={new QueryClient()}>
      <Fotos />
    </QueryClientProvider>,
  );
  await userEvent.upload(screen.getByLabelText(/Até 5 fotos/), arquivo);
  expect(screen.getByRole("img")).toBeVisible();
  await userEvent.click(screen.getByText("Remover foto.jpg"));
  expect(revogar).toHaveBeenCalledWith("blob:foto");
});
it("repete somente a falha confirmada e preserva o ID de sucesso", async () => {
  POST.mockResolvedValueOnce({ data: { id: 5 } })
    .mockRejectedValueOnce(new ErroApi(503, "Imagem indisponível"))
    .mockRejectedValueOnce(new TypeError())
    .mockResolvedValueOnce({ data: { id: 6 } });
  const cliente = new QueryClient();
  const sinal = new AbortController().signal;
  const parcial = await enviarFotos(
    [{ arquivo }, { arquivo }, { arquivo }],
    "chamados",
    1,
    cliente,
    sinal,
  );
  expect(parcial.map((f) => f.resultado)).toEqual([
    "enviada",
    "repetir",
    "incerto",
  ]);
  await enviarFotos(parcial, "chamados", 1, cliente, sinal);
  expect(POST).toHaveBeenCalledTimes(4);
  expect(cliente.getQueryData(["anexos", "chamados", 1])).toEqual([
    { id: 5 },
    { id: 6 },
  ]);
});
it("não exibe uma imagem sem permissão", async () => {
  const cliente = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  cliente.setQueryData(
    ["anexos", "etapas", 7],
    [{ id: 1, legenda: "Restrita" }],
  );
  GET.mockRejectedValue(new ErroApi(404, "Restrita"));
  render(
    <QueryClientProvider client={cliente}>
      <Galeria origem="etapas" id={7} />
    </QueryClientProvider>,
  );
  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Imagem indisponível.",
  );
  expect(screen.queryByRole("img")).toBeNull();
});
