import "@testing-library/jest-dom/vitest";
import { useState } from "react";
import {
  render,
  act,
  cleanup,
  screen,
  fireEvent,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { Endereco, endereco, type Localizacao } from "./Endereco";
function Amostra() {
  const [valor, alterar] = useState<Localizacao>({ endereco: "Rua A" });
  return <Endereco valor={valor} alterar={alterar} />;
}
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
it("aceita endereço manual sem GPS e normaliza o CEP corrigido", () => {
  expect(endereco.safeParse({ endereco: "Rua A" }).success).toBe(true);
  expect(endereco.safeParse({ endereco: "Rua A", cep: "60" }).success).toBe(
    false,
  );
  expect(endereco.parse({ endereco: "Rua A", cep: "60000-123" }).cep).toBe(
    "60000123",
  );
  expect(endereco.safeParse({ endereco: "Rua A", latitude: 10 }).success).toBe(
    false,
  );
});
it.each([1, 2])(
  "preserva o endereço quando a localização falha com código %i",
  async (code) => {
    const usuario = userEvent.setup();
    const obter = vi.fn((_, falhar) => falhar({ code }));
    vi.stubGlobal("navigator", { geolocation: { getCurrentPosition: obter } });
    render(<Amostra />);
    expect(obter).not.toHaveBeenCalled();
    await usuario.click(screen.getByText("Usar minha posição"));
    expect(screen.getByRole("status")).toHaveTextContent(
      "Continue com o endereço",
    );
    expect(screen.getByLabelText("Endereço ou trecho")).toHaveValue("Rua A");
  },
);
it("não perde a correção manual enquanto aguarda a posição e permite removê-la", () => {
  let concluir!: PositionCallback;
  vi.stubGlobal("navigator", {
    geolocation: {
      getCurrentPosition: (cb: PositionCallback) => {
        concluir = cb;
      },
    },
  });
  render(<Amostra />);
  fireEvent.click(screen.getByText("Usar minha posição"));
  fireEvent.change(screen.getByLabelText("Endereço ou trecho"), {
    target: { value: "Rua B" },
  });
  act(() =>
    concluir({
      coords: { latitude: -3.7654321, longitude: -38.5 },
    } as GeolocationPosition),
  );
  expect(screen.getByRole("status")).toHaveTextContent("-3.765432");
  fireEvent.click(screen.getByText("Remover posição"));
  expect(screen.getByLabelText("Endereço ou trecho")).toHaveValue("Rua B");
  expect(screen.queryByRole("status")).toBeNull();
});
