import { Navigate } from "react-router";
import { Home, User, PlusCircle, MapPin } from "lucide-react";
import { EstruturaInterna } from "@/aplicacao/EstruturaInterna";
import { Botao } from "@/compartilhado/interface/Botao";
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
      identificacao={
        perfil === "cidadao" && conta.prefeitura
          ? conta.prefeitura.municipio + ", " + conta.prefeitura.uf
          : conta.nome
      }
      destinos={[
        { nome: "Início", icone: Home, caminho: caminhos[perfil] },
        ...(perfil === "cidadao"
          ? [
              { nome: "Mapa", icone: MapPin, caminho: "/cidadao/mapa" },
              {
                nome: "Registrar",
                icone: PlusCircle,
                caminho: "/cidadao/registrar",
              },
              { nome: "Perfil", icone: User, caminho: "/cidadao/perfil" },
            ]
          : []),
      ]}
      acoes={
        <Botao secundario onClick={sair}>
          Sair
        </Botao>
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
