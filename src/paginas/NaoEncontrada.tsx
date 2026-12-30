import { Link } from "react-router";

export function NaoEncontrada() {
  return (
    <>
      <title>Página não encontrada | RUA</title>
      <p className="font-bold text-acao">Erro 404</p>
      <h1 className="mt-2 text-2xl font-bold">Página não encontrada</h1>
      <Link
        to="/"
        className="mt-6 inline-block rounded-xl bg-acao px-5 py-3 font-semibold text-sobre-acao hover:underline"
      >
        Voltar ao início
      </Link>
    </>
  );
}
