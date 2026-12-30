import { StrictMode } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { consultas, restaurar } from "@/modulos/sessao/sessao";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { Aplicacao, rotas } from "@/aplicacao/Aplicacao";
import "@fontsource-variable/inter";
import "./estilos.css";

void restaurar();
const roteador = createBrowserRouter(rotas);
createRoot(document.getElementById("raiz")!).render(
  <StrictMode>
    <QueryClientProvider client={consultas}>
      <Aplicacao roteador={roteador} />
    </QueryClientProvider>
  </StrictMode>,
);
