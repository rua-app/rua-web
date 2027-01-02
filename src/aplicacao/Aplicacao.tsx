import type { ComponentProps } from "react";
import { Outlet, RouterProvider, type RouteObject } from "react-router";
import { Estado } from "@/compartilhado/interface/Estado";
import { Area, caminhos, Painel } from "@/modulos/sessao/Area";
import { useSessao, type Conta } from "@/modulos/sessao/sessao";
import marca from "@/marca.png";
import cidade from "@/cidade.jpeg";

export function EstruturaAcesso() {
  return (
    <main className="mx-auto grid min-h-dvh max-w-[100rem] items-start gap-6 lg:items-center bg-superficie px-4 py-3 lg:grid-cols-2 lg:p-6">
      <div className="relative hidden h-full overflow-hidden rounded-3xl lg:block">
        <img
          alt=""
          src={cidade}
          className="absolute size-full object-cover object-[71%_center]"
        />
        <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-slate-950/95 via-slate-950/10 to-transparent p-12 text-white">
          <p className="text-[clamp(2rem,3.4vw,3rem)] leading-tight font-bold">
            Sua cidade,
            <br />
            rua por rua.
          </p>
          <p className="mt-4">Registre um problema e acompanhe a solução.</p>
        </div>
      </div>
      <div className="mx-auto w-full max-w-[30rem] lg:max-w-[31rem] lg:py-10">
        <div className="mb-4 flex items-center gap-3 lg:mb-14">
          <img
            src={marca}
            width="40"
            height="40"
            className="scale-150"
            alt=""
          />
          <h1 className="text-2xl font-bold lg:text-3xl">RUA</h1>
          <span className="ml-auto text-xs font-semibold text-suave lg:ml-2 lg:text-sm">
            Registro Urbano Aberto
          </span>
        </div>
        <img
          alt=""
          src={cidade}
          className="mb-6 aspect-video w-full rounded-2xl object-cover lg:hidden"
        />
        <Outlet />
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
              path: "notificacoes",
              lazy: async () => ({
                Component: (await import("@/paginas/Notificacoes"))
                  .Notificacoes,
              }),
            },
            {
              path: "meus",
              lazy: async () => ({
                Component: (await import("@/paginas/MeusChamados"))
                  .MeusChamados,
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
