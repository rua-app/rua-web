import type { ComponentProps } from "react";
import { Outlet, RouterProvider, type RouteObject } from "react-router";
import { Estado } from "@/compartilhado/interface/Estado";
import { Area, caminhos, Painel } from "@/modulos/sessao/Area";
import { useSessao, type Conta } from "@/modulos/sessao/sessao";
import marca from "@/marca.png";
import cidade from "@/cidade.jpeg";
import { SeletorTema } from "@/compartilhado/tema/SeletorTema";

export function EstruturaAcesso() {
  return (
    <main className="mx-auto grid min-h-dvh max-w-[100rem] items-center gap-5 bg-superficie p-5 lg:grid-cols-2 lg:p-8">
      <div className="relative hidden h-full overflow-hidden rounded-3xl lg:block">
        <img alt="" src={cidade} className="absolute size-full object-cover" />
        <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-slate-950/95 via-slate-950/10 to-transparent p-12 text-white">
          <p className="text-4xl font-bold">
            Sua cidade,
            <br />
            rua por rua.
          </p>
          <p className="mt-4">Registre um problema e acompanhe a solução.</p>
        </div>
      </div>
      <div className="mx-auto w-full max-w-md">
        <div className="mb-6 flex items-center gap-2">
          <img
            src={marca}
            width="56"
            height="56"
            className="rounded-full"
            alt=""
          />
          <h1 className="text-2xl font-bold">RUA</h1>
          <span className="text-xs font-semibold">Registro Urbano Aberto</span>
        </div>
        <img
          alt=""
          src={cidade}
          className="mb-5 aspect-[3/1] w-full rounded-2xl object-cover lg:hidden"
        />
        <Outlet />
        <div className="mt-6 text-center">
          <SeletorTema />
        </div>
      </div>
    </main>
  );
}
const carregando = <Estado tipo="carregando" mensagem="Carregando página" />;
export const rotas: RouteObject[] = [
  {
    path: "/",
    Component: EstruturaAcesso,
    hydrateFallbackElement: carregando,
    children: [
      {
        index: true,
        lazy: async () => ({
          Component: (await import("@/paginas/Inicio")).Inicio,
        }),
      },
      {
        path: "cadastro",
        lazy: async () => ({
          Component: (await import("@/paginas/Cadastro")).Cadastro,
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
  ...(Object.keys(caminhos) as Conta["perfil"][]).map((perfil) => ({
    path: caminhos[perfil],
    element: <Area perfil={perfil} />,
    hydrateFallbackElement: carregando,
    children:
      perfil === "cidadao"
        ? [
            {
              index: true as const,
              lazy: async () => ({
                Component: (await import("@/paginas/InicioCidadao"))
                  .InicioCidadao,
              }),
            },
            {
              path: "mapa",
              lazy: async () => ({
                Component: (await import("@/paginas/Mapa")).Mapa,
              }),
            },
            {
              path: "registrar",
              lazy: async () => ({
                Component: (await import("@/paginas/Registro")).Registro,
              }),
            },
            {
              path: "chamados/:id",
              lazy: async () => ({
                Component: (await import("@/paginas/DetalheChamado"))
                  .DetalheChamado,
              }),
            },
            {
              path: "perfil",
              lazy: async () => ({
                Component: (await import("@/paginas/Perfil")).Perfil,
              }),
            },
          ]
        : [{ index: true as const, Component: Painel }],
  })),
];
export function Aplicacao({
  roteador,
}: {
  roteador: ComponentProps<typeof RouterProvider>["router"];
}) {
  const { carregando: recuperando } = useSessao();
  return recuperando ? carregando : <RouterProvider router={roteador} />;
}
