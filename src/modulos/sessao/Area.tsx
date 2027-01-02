import { Sino } from "@/modulos/notificacoes/Sino";
import { Navigate } from "react-router";
import { Home, User, Plus, Map, ClipboardList, LogOut } from "lucide-react";
import { EstruturaInterna } from "@/aplicacao/EstruturaInterna";
import { sair, useSessao, type Conta } from "./sessao";

export const caminhos = {
  cidadao: "/cidadao",
  prefeitura: "/prefeitura",
  secretaria: "/secretaria",
  administrador: "/administracao",
};
const nomes = {
  cidadao: "Cidadão",
  prefeitura: "Prefeitura",
  secretaria: "Secretaria",
  administrador: "Administração",
};
export function Area({ perfil }: { perfil: Conta["perfil"] }) {
  const { conta } = useSessao();
  if (!conta) return <Navigate to="/" replace />;
  if (perfil !== conta.perfil)
    return <Navigate to={caminhos[conta.perfil]} replace />;
  return (
    <EstruturaInterna
      area={perfil === "cidadao" ? "Cidadão" : "Gestão"}
      nomeConta={conta.nome}
      avisos={
        perfil === "cidadao" &&
        conta.prefeitura && (
          <Sino conta={conta.id} municipio={conta.prefeitura.id} />
        )
      }
      identificacao={
        perfil === "cidadao" && conta.prefeitura
          ? conta.prefeitura.municipio + ", " + conta.prefeitura.uf
          : nomes[perfil]
      }
      destinos={[
        { nome: "Início", icone: Home, caminho: caminhos[perfil] },
        ...(perfil === "cidadao"
          ? [
              { nome: "Mapa", icone: Map, caminho: "/cidadao/mapa" },
              {
                nome: "Registrar",
                icone: Plus,
                caminho: "/cidadao/registrar",
              },
              { nome: "Meus", icone: ClipboardList, caminho: "/cidadao/meus" },
              { nome: "Perfil", icone: User, caminho: "/cidadao/perfil" },
            ]
          : []),
      ]}
      acoes={
        <button
          onClick={sair}
          title="Sair"
          aria-label="Sair"
          className="grid size-9 place-items-center rounded-xl text-suave hover:bg-nuvem lg:size-12"
        >
          <LogOut size={19} aria-hidden />
        </button>
      }
    />
  );
}
export function Painel() {
  const { conta } = useSessao();
  if (!conta) return null;
  return (
    <>
      <h1 className="text-2xl font-bold">{nomes[conta.perfil]}</h1>
      <p className="mt-3">Olá, {conta.nome}!</p>
      {conta.prefeitura && (
        <p>
          {conta.prefeitura.municipio}, {conta.prefeitura.uf}
        </p>
      )}
    </>
  );
}
