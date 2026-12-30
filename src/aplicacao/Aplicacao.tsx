import type { ComponentProps } from "react";
import { Outlet, RouterProvider, type RouteObject } from "react-router";
import { Estado } from "@/compartilhado/interface/Estado";
import marca from "@/marca.png";
import { SeletorTema } from "@/compartilhado/tema/SeletorTema";

export function EstruturaAcesso() {
  return (
    <main className="grid min-h-dvh place-items-center px-4 py-8 text-center">
      <div className="w-full max-w-lg rounded-3xl bg-superficie px-5 pb-8 pt-6 shadow-sm sm:px-12">
        <img
          src={marca}
          width="104"
          height="104"
          className="mx-auto rounded-full"
          alt=""
        />
        <Outlet />
        <div className="mt-8">
          <SeletorTema />
        </div>
      </div>
    </main>
  );
}

export const rotas: RouteObject[] = [
  {
    path: "/",
    Component: EstruturaAcesso,
    hydrateFallbackElement: (
      <Estado tipo="carregando" mensagem="Carregando página" />
    ),
    children: [
      {
        index: true,
        lazy: async () => ({
          Component: (await import("@/paginas/Inicio")).Inicio,
        }),
      },
      {
        path: "*",
        lazy: async () => ({
          Component: (await import("@/paginas/NaoEncontrada")).NaoEncontrada,
        }),
      },
    ],
  },
];

export function Aplicacao({
  roteador,
}: {
  roteador: ComponentProps<typeof RouterProvider>["router"];
}) {
  return <RouterProvider router={roteador} />;
}
