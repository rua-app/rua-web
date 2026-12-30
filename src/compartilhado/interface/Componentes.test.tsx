import "@testing-library/jest-dom/vitest";
import { useState } from "react";
import { afterEach, it, expect, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { Botao } from "./Botao";
import { Campo } from "./Campo";
import { Dialogo } from "./Dialogo";
import { Estado } from "./Estado";

afterEach(cleanup);
it("associa o erro e permite tabular do campo ao botão", async () => {
  const usuario = userEvent.setup();
  const { container } = render(
    <>
      <Campo rotulo="E-mail" erro="Informe o e-mail" />
      <Botao>Salvar</Botao>
    </>,
  );
  await usuario.tab();
  const campo = screen.getByRole("textbox", { name: "E-mail" });
  expect(campo).toHaveFocus();
  expect(campo).toHaveAccessibleDescription("Informe o e-mail");
  expect(campo).toBeInvalid();
  await usuario.tab();
  expect(screen.getByRole("button")).toHaveFocus();
  expect((await axe.run(container)).violations).toEqual([]);
});
it("fecha com Escape e devolve o foco ao acionador", async () => {
  const usuario = userEvent.setup();
  render(
    <Dialogo
      acionador="Editar"
      titulo="Editar dados"
      descricao="Confira o nome"
    >
      <Campo rotulo="Nome" />
    </Dialogo>,
  );
  const botao = screen.getByRole("button", { name: "Editar" });
  await usuario.click(botao);
  expect(screen.getByRole("textbox")).toHaveFocus();
  expect((await axe.run(screen.getByRole("dialog"))).violations).toEqual([]);
  await usuario.keyboard("{Escape}");
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(botao).toHaveFocus();
});
it("bloqueia o segundo envio durante a espera", async () => {
  const enviar = vi.fn();
  function Formulario() {
    const [pendente, aguardar] = useState(false);
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          aguardar(true);
          enviar();
        }}
      >
        <Botao type="submit" pendente={pendente}>
          Enviar
        </Botao>
      </form>
    );
  }
  render(<Formulario />);
  await userEvent.dblClick(screen.getByRole("button"));
  expect(enviar).toHaveBeenCalledOnce();
  expect(screen.getByRole("button")).toBeDisabled();
});
it("anuncia estados e permite repetir uma consulta com erro", async () => {
  const repetir = vi.fn();
  const { rerender } = render(<Estado tipo="carregando" mensagem="Buscando" />);
  expect(screen.getByRole("status")).toHaveTextContent("Buscando");
  rerender(<Estado tipo="vazio" mensagem="Sem resultados" />);
  expect(screen.getByRole("status")).toHaveTextContent("Sem resultados");
  rerender(
    <Estado tipo="erro" mensagem="Falha na busca" tentarNovamente={repetir} />,
  );
  expect(screen.getByRole("alert")).toHaveTextContent("Falha na busca");
  await userEvent.click(screen.getByRole("button"));
  expect(repetir).toHaveBeenCalledOnce();
});
