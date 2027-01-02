import { useState, type FormEvent } from "react";
import { Navigate, Link, useLocation } from "react-router";
import { ArrowRight } from "lucide-react";
import { Botao } from "@/compartilhado/interface/Botao";
import { Campo } from "@/compartilhado/interface/Campo";
import { ErroApi } from "@/compartilhado/api/cliente";
import { entrar, useSessao } from "@/modulos/sessao/sessao";
import { AcessoGoogle } from "@/modulos/sessao/AcessoGoogle";
import { caminhos } from "@/modulos/sessao/Area";

export function Inicio() {
  const local = useLocation();
  const { conta, aviso } = useSessao();
  const [erro, falhar] = useState("");
  const [pendente, aguardar] = useState(false);
  if (conta) return <Navigate replace to={caminhos[conta.perfil]} />;
  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (pendente) return;
    const dados = new FormData(evento.currentTarget);
    aguardar(true);
    falhar("");
    try {
      await entrar(
        String(dados.get("email")).trim(),
        String(dados.get("senha")),
      );
    } catch (e) {
      falhar(
        e instanceof ErroApi
          ? e.status === 401
            ? "E-mail ou senha inválidos."
            : e.message
          : "Não foi possível conectar. Verifique sua conexão.",
      );
    } finally {
      aguardar(false);
    }
  }
  return (
    <>
      <div className="mb-7">
        <div>
          <h2 className="text-2xl font-bold tracking-tight lg:text-[2rem] lg:leading-tight">
            Que bom ter você aqui.
          </h2>
          <p className="mt-3 hidden text-suave lg:block">
            Entre para acompanhar os chamados da sua cidade.
          </p>
        </div>
      </div>
      <AcessoGoogle />
      <form onSubmit={enviar} className="grid gap-5 text-left">
        {local.state?.cadastro && (
          <p role="status">Conta criada. Entre com seu e-mail e senha.</p>
        )}
        <Campo
          rotulo="E-mail"
          name="email"
          type="email"
          autoComplete="username"
          required
        />
        <Campo
          rotulo="Senha"
          name="senha"
          type="password"
          autoComplete="current-password"
          required
        />
        {(erro || aviso) && (
          <p role="alert" className="text-erro">
            {erro || aviso}
          </p>
        )}
        <Botao className="mt-5 min-h-12" type="submit" pendente={pendente}>
          {!pendente && <ArrowRight aria-hidden size={18} />}
          {pendente ? "Entrando…" : "Entrar"}
        </Botao>
        <Link
          to="/cadastro"
          className="mt-6 text-center text-sm font-semibold text-acao hover:underline"
        >
          Primeiro acesso? Crie sua conta
        </Link>
      </form>
    </>
  );
}
