import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter } from "react-router";
import { afterEach, expect, it } from "vitest";
import { Aplicacao, rotas } from "./Aplicacao";

afterEach(cleanup);
function abrir(caminho: string) {
  const roteador = createMemoryRouter(rotas, { initialEntries: [caminho] });
  render(<Aplicacao roteador={roteador} />);
  return roteador;
}
it("apresenta o nome e a finalidade do RUA no início", async () => {
  abrir("/");
  expect(await screen.findByRole("button", { name: "Entrar" })).toBeVisible();
  expect(await screen.findByRole("heading", { name: "RUA" })).toBeVisible();
  expect(screen.getByText("Registro Urbano Aberto")).toBeVisible();
});
it("permite voltar ao início pelo teclado após acessar uma rota desconhecida", async () => {
  const usuario = userEvent.setup();
  const roteador = abrir("/rota/inexistente");
  expect(
    await screen.findByRole("heading", { name: "Página não encontrada" }),
  ).toBeVisible();
  expect(screen.getByText("Erro 404")).toBeVisible();
  await usuario.tab();
  expect(screen.getByRole("link", { name: "Voltar ao início" })).toHaveFocus();
  await usuario.keyboard("{Enter}");
  expect(await screen.findByRole("button", { name: "Entrar" })).toBeVisible();
  expect(await screen.findByRole("heading", { name: "RUA" })).toBeVisible();
  expect(roteador.state.location.pathname).toBe("/");
});

it("mantém o acesso claro e permite conferir a senha", async () => {
  localStorage.setItem("rua.tema", "escuro");
  try {
    abrir("/");
    const senha = await screen.findByLabelText("Senha");
    expect(screen.queryByRole("combobox", { name: "Tema" })).toBeNull();
    expect(document.documentElement).not.toHaveAttribute("data-tema");
    const usuario = userEvent.setup();
    await usuario.click(screen.getByRole("button", { name: "Mostrar senha" }));
    expect(senha).toHaveAttribute("type", "text");
    await usuario.click(screen.getByRole("button", { name: "Ocultar senha" }));
    expect(senha).toHaveAttribute("type", "password");
  } finally {
    localStorage.removeItem("rua.tema");
  }
});
