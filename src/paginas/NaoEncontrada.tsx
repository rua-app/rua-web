import { Link } from "react-router";

export function NaoEncontrada() {
  return (
    <>
      <title>Página não encontrada | RUA</title>
      <p className="font-bold text-azul">Erro 404</p>
      <h1 className="mt-2 text-2xl font-bold">Página não encontrada</h1>
      <Link
        to="/"
        className="mt-6 inline-block rounded-xl bg-azul px-5 py-3 font-semibold text-white hover:bg-blue-700 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-grafite"
      >
        Voltar ao início
      </Link>
    </>
  );
}
