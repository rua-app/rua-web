import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { Aplicacao, rotas } from "@/aplicacao/Aplicacao";
import "@fontsource-variable/inter";
import "./estilos.css";

const roteador = createBrowserRouter(rotas);
createRoot(document.getElementById("raiz")!).render(
  <StrictMode>
    <Aplicacao roteador={roteador} />
  </StrictMode>,
);
