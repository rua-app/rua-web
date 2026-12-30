import "@testing-library/jest-dom/vitest";
import { afterEach, it, expect } from "vitest";
import { render, cleanup, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Home, Map } from "lucide-react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { EstruturaInterna } from "./EstruturaInterna";
afterEach(cleanup);
it.each(["Cidadão", "Gestão"] as const)(
  "indica o destino ativo e aceita navegação por teclado em %s",
  async (area) => {
    const usuario = userEvent.setup();
    const destinos = [
      { caminho: "/", nome: "Início", icone: Home },
      { caminho: "/mapa", nome: "Mapa", icone: Map },
    ];
    const roteador = createMemoryRouter([
      {
        path: "/",
        element: <EstruturaInterna area={area} destinos={destinos} />,
        children: [
          { index: true, element: <p>Principal</p> },
          { path: "mapa", element: <p>Localização</p> },
        ],
      },
    ]);
    render(<RouterProvider router={roteador} />);
    expect(
      screen.getByRole("navigation", { name: "RUA " + area }),
    ).toBeVisible();
    expect(screen.getByRole("link", { current: "page" })).toHaveTextContent(
      "Início",
    );
    await usuario.tab();
    expect(screen.getByText("Ir para o conteúdo")).toHaveFocus();
    screen.getByRole("link", { name: "Mapa" }).focus();
    await usuario.keyboard("{Enter}");
    expect(await screen.findByText("Localização")).toBeVisible();
    expect(screen.getByRole("link", { current: "page" })).toHaveTextContent(
      "Mapa",
    );
    expect(screen.queryByText("Índice")).toBeNull();
  },
);
