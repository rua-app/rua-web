import { StrictMode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { Aplicacao, rotas } from "@/aplicacao/Aplicacao";
import "@fontsource-variable/inter";
import "./estilos.css";

const roteador = createBrowserRouter(rotas);
const consultas = new QueryClient({
  defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
});
createRoot(document.getElementById("raiz")!).render(
  <StrictMode>
    <QueryClientProvider client={consultas}>
      <Aplicacao roteador={roteador} />
    </QueryClientProvider>
  </StrictMode>,
);
