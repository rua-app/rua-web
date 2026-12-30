import "@testing-library/jest-dom/vitest";
import { afterEach, expect, it, vi } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { api, ErroApi } from "@/compartilhado/api/cliente";
import { Cadastro } from "./Cadastro";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
async function preencher() {
  vi.spyOn(api, "GET").mockResolvedValue({
    data: {
      count: 1,
      previous: null,
      next: null,
      results: [{ id: 3, municipio: "Goiânia", uf: "GO" }],
    },
    response: new Response(),
  });
  render(
    <QueryClientProvider client={new QueryClient()}>
      <MemoryRouter initialEntries={["/cadastro"]}>
        <Routes>
          <Route path="/cadastro" element={<Cadastro />} />
          <Route path="/" element={<p>Login</p>} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
  const usuario = userEvent.setup();
  await screen.findByRole("option", { name: "Goiânia, GO" });
  for (const [nome, value] of [
    ["Nome completo", "Ana"],
    ["E-mail", "ana@example.org"],
    ["Senha", "teste"],
  ])
    fireEvent.change(screen.getByLabelText(nome), { target: { value } });
  await usuario.selectOptions(screen.getByRole("combobox"), "3");
  return screen.getByRole("button", { name: "Criar conta" });
}
it.each([
  ["email", "E-mail"],
  ["prefeitura_id", "Município de residência"],
])("associa a recusa de %s ao campo", async (campo, nome) => {
  vi.spyOn(api, "POST").mockRejectedValue(
    new ErroApi(400, "Dados inválidos.", { [campo]: ["Valor inválido."] }),
  );
  await userEvent.click(await preencher());
  await screen.findByRole("alert");
  expect(screen.getByLabelText(nome)).toHaveAccessibleDescription(
    "Valor inválido.",
  );
});
it("preserva os dados em falha de conexão", async () => {
  vi.spyOn(api, "POST").mockRejectedValue(new TypeError());
  await userEvent.click(await preencher());
  expect(await screen.findByRole("alert")).toHaveTextContent("conexão");
  expect(screen.getByLabelText("E-mail")).toHaveValue("ana@example.org");
});
it("envia uma única vez e segue ao login", async () => {
  const enviar = vi.spyOn(api, "POST").mockImplementation(async () => {
    await new Promise((r) => setTimeout(r, 150));
    return { data: { id: 1 }, response: new Response(null, { status: 201 }) };
  });
  await userEvent.dblClick(await preencher());
  expect(await screen.findByText("Login")).toBeVisible();
  expect(enviar).toHaveBeenCalledTimes(1);
  expect(enviar).toHaveBeenCalledWith("/api/v1/cidadaos/", {
    body: {
      nome: "Ana",
      email: "ana@example.org",
      senha: "teste",
      prefeitura_id: 3,
    },
  });
});
