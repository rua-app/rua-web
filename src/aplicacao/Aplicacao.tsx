import type { ComponentProps } from "react";
import { Outlet, RouterProvider, type RouteObject } from "react-router";
import { Inicio } from "@/paginas/Inicio";
import { NaoEncontrada } from "@/paginas/NaoEncontrada";
import marca from "@/marca.png";

function Estrutura() {
  return (
    <main className="grid min-h-dvh place-items-center bg-[#f3f4f6] px-4 py-8 text-center text-grafite">
      <div className="w-full max-w-lg rounded-3xl bg-white px-5 pb-10 pt-6 shadow-sm sm:px-12">
        <img src={marca} width="104" height="104" className="mx-auto" alt="" />
        <Outlet />
      </div>
    </main>
  );
}

export const rotas: RouteObject[] = [
  {
    path: "/",
    Component: Estrutura,
    children: [
      { index: true, Component: Inicio },
      { path: "*", Component: NaoEncontrada },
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
