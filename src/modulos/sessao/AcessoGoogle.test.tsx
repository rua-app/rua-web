import "@testing-library/jest-dom/vitest";
import { afterEach, it, expect, vi } from "vitest";
import { render, screen, cleanup, waitFor, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { api, ErroApi } from "@/compartilhado/api/cliente";
import { AcessoGoogle } from "./AcessoGoogle";
import type { IdentidadeGoogle } from "./google";
const iniciar = vi.hoisted(() => vi.fn());
vi.mock("./sessao", () => ({ iniciar }));
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  iniciar.mockReset();
});
async function abrir() {
  vi.stubEnv("VITE_GOOGLE_CLIENT_ID", "cliente-teste");
  const initialize = vi.fn<IdentidadeGoogle["initialize"]>();
  vi.stubGlobal("google", {
    accounts: { id: { initialize, renderButton: vi.fn() } },
  });
  render(
    <QueryClientProvider client={new QueryClient()}>
      <AcessoGoogle />
      <input aria-label="E-mail" />
    </QueryClientProvider>,
  );
  await waitFor(() => expect(initialize).toHaveBeenCalledOnce());
  return () =>
    initialize.mock.calls[0][0].callback({ credential: "identidade-de-teste" });
}
it("aceita um retorno válido uma vez e não imprime o token", async () => {
  const log = vi.spyOn(console, "log");
  const data = { acesso: "a", renovacao: "r" };
  const enviar = vi
    .spyOn(api, "POST")
    .mockResolvedValue({ data, response: new Response() });
  const receber = await abrir();
  await act(async () => {
    receber();
    receber();
  });
  expect(enviar).toHaveBeenCalledOnce();
  expect(iniciar).toHaveBeenCalledWith(data);
  expect(JSON.stringify(log.mock.calls)).not.toContain("identidade-de-teste");
});
it.each([401, 429])(
  "permite e-mail após expiração ou recusa %s",
  async (status) => {
    vi.spyOn(api, "POST").mockRejectedValue(new ErroApi(status, "Recusado"));
    const receber = await abrir();
    await act(async () => receber());
    expect(screen.getByRole("alert")).toHaveTextContent("use seu e-mail");
    expect(document.body.textContent).not.toContain("identidade-de-teste");
    expect(iniciar).not.toHaveBeenCalled();
  },
);
it.each([true, false])(
  "trata a residência inicial com cancelamento %s",
  async (cancelar) => {
    vi.spyOn(api, "GET").mockResolvedValue({
      data: { results: [{ id: 2, municipio: "Fortaleza", uf: "CE" }] },
      response: new Response(),
    });
    const enviar = vi
      .spyOn(api, "POST")
      .mockRejectedValueOnce(
        new ErroApi(400, "Inválido", { prefeitura_id: ["Obrigatório"] }),
      )
      .mockResolvedValue({
        data: { acesso: "a", renovacao: "r" },
        response: new Response(),
      });
    const receber = await abrir();
    await act(async () => receber());
    await screen.findByText("Fortaleza, CE");
    if (cancelar) {
      await userEvent.click(screen.getByText("Cancelar"));
      expect(screen.queryByRole("combobox")).toBeNull();
      expect(screen.getByLabelText("E-mail")).toBeEnabled();
      expect(enviar).toHaveBeenCalledOnce();
    } else {
      await userEvent.selectOptions(screen.getByRole("combobox"), "2");
      await userEvent.click(screen.getByText("Concluir cadastro"));
      expect(enviar).toHaveBeenLastCalledWith(
        "/api/v1/autenticacao/google/",
        expect.objectContaining({
          body: { token_identidade: "identidade-de-teste", prefeitura_id: 2 },
        }),
      );
      expect(iniciar).toHaveBeenCalledOnce();
    }
  },
);
