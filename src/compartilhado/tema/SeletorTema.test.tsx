import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { SeletorTema } from "./SeletorTema";

afterEach(() => {
  cleanup();
  localStorage.clear();
  delete document.documentElement.dataset.tema;
  vi.unstubAllGlobals();
});

it("acompanha o sistema até a escolha manual e recupera a escolha na recarga", async () => {
  const usuario = userEvent.setup();
  const preferencia = Object.assign(new EventTarget(), { matches: true });
  vi.stubGlobal("matchMedia", () => preferencia);
  const raiz = document.documentElement;
  const { unmount } = render(
    <>
      <input aria-label="Busca" defaultValue="Centro" />
      <SeletorTema />
    </>,
  );
  expect(raiz.dataset.tema).toBe("escuro");
  preferencia.matches = false;
  preferencia.dispatchEvent(new Event("change"));
  expect(raiz.dataset.tema).toBe("claro");
  const seletor = screen.getByRole("combobox", { name: "Tema" });
  await usuario.selectOptions(seletor, "escuro");
  preferencia.dispatchEvent(new Event("change"));
  expect(raiz.dataset.tema).toBe("escuro");
  expect(screen.getByLabelText("Busca")).toHaveValue("Centro");
  unmount();
  render(<SeletorTema />);
  expect(screen.getByRole("combobox")).toHaveValue("escuro");
  await usuario.selectOptions(screen.getByRole("combobox"), "sistema");
  expect(raiz.dataset.tema).toBe("claro");
});
