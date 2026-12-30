import { useSessao } from "@/modulos/sessao/sessao";
import { FiltrosCidade } from "@/modulos/chamados/FiltrosCidade";
import { Estado } from "@/compartilhado/interface/Estado";
import cidade from "@/cidade.jpeg";
import { Link } from "react-router";

export function InicioCidadao() {
  const { conta } = useSessao();
  if (!conta?.prefeitura)
    return (
      <Estado tipo="vazio" mensagem="Município de residência indisponível." />
    );
  return (
    <>
      <div className="relative mb-6 hidden overflow-hidden rounded-2xl bg-blue-50 p-8 text-blue-950 lg:block">
        <img
          alt=""
          src={cidade}
          className="absolute inset-y-0 right-0 h-full w-3/5 object-cover mask-l-from-60%"
        />
        <div className="relative w-2/5 wrap-anywhere">
          <p className="text-sm font-bold uppercase tracking-wide">
            {conta.prefeitura.municipio}, {conta.prefeitura.uf}
          </p>
          <p className="mt-3 text-4xl font-bold">
            Olá, {conta.nome.split(" ")[0]}!
          </p>
          <p className="mt-2">O que está acontecendo na sua rua?</p>
          <Link
            className="mt-4 inline-block rounded-xl bg-azul px-4 py-3 font-semibold text-white"
            to="/cidadao/registrar"
          >
            Registrar problema
          </Link>
        </div>
      </div>
      <h1 className="mb-5 text-2xl font-bold">Chamados da cidade</h1>
      <FiltrosCidade
        key={conta.prefeitura.id}
        contaId={conta.id}
        municipioId={conta.prefeitura.id}
      />
    </>
  );
}
