import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { atualizarPerfil, useSessao } from "@/modulos/sessao/sessao";
import { Municipio } from "@/modulos/municipios/Municipio";
import { Campo } from "@/compartilhado/interface/Campo";
import { Botao } from "@/compartilhado/interface/Botao";
import { ErroApi } from "@/compartilhado/api/cliente";
import cidade from "@/cidade.jpeg";

export function Perfil() {
  const { conta } = useSessao();
  const [nome, renomear] = useState(conta?.nome ?? "");
  const [municipio, selecionar] = useState("");
  const [pendente, aguardar] = useState(false);
  const [erro, falhar] = useState("");
  const [sucesso, confirmar] = useState(false);
  const navegar = useNavigate();
  if (!conta) return null;
  const residencia = conta.prefeitura;
  const mudouNome = nome.trim() !== conta.nome;
  const mudouCidade = !!municipio && Number(municipio) !== residencia?.id;
  async function salvar(evento: FormEvent) {
    evento.preventDefault();
    if (pendente || (!mudouNome && !mudouCidade)) return;
    aguardar(true);
    falhar("");
    confirmar(false);
    try {
      const mudou = await atualizarPerfil({
        ...(mudouNome && { nome: nome.trim() }),
        ...(mudouCidade && { prefeitura_id: Number(municipio) }),
      });
      if (mudou) navegar("/cidadao", { replace: true });
      else {
        renomear(nome.trim());
        confirmar(true);
      }
    } catch (e) {
      falhar(
        e instanceof ErroApi && e.status === 400
          ? "Confira o nome e selecione um município ativo."
          : "Não foi possível confirmar a atualização. Confira sua conexão.",
      );
    } finally {
      aguardar(false);
    }
  }
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">Meu perfil</h1>
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_2fr]">
        <section className="overflow-hidden rounded-2xl bg-superficie text-center shadow-sm">
          <img
            className="hidden aspect-[3/1] w-full object-cover lg:block"
            alt=""
            src={cidade}
          />
          <div className="flex items-center gap-4 p-5 lg:flex-col">
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-acao/10 text-xl font-bold text-acao">
              {conta.nome.slice(0, 1).toUpperCase()}
            </span>
            <div className="wrap-anywhere">
              <h2 className="text-lg font-bold">{conta.nome}</h2>
              {residencia && (
                <p>
                  {residencia.municipio}, {residencia.uf}
                </p>
              )}
            </div>
          </div>
        </section>
        <form
          onSubmit={salvar}
          className="grid gap-5 rounded-2xl bg-superficie p-5 shadow-sm"
          onChange={() => {
            confirmar(false);
            falhar("");
          }}
        >
          <h2 className="text-lg font-bold">Dados da conta</h2>
          <Campo
            rotulo="Nome"
            value={nome}
            maxLength={150}
            required
            onChange={(e) => renomear(e.target.value)}
          />
          <Campo rotulo="E-mail" value={conta.email} readOnly />
          <Municipio valor={municipio} selecionar={selecionar} />
          <p className="rounded-xl bg-acao/10 p-3 text-sm">
            Ao mudar de município, você só poderá consultar os chamados da nova
            cidade, inclusive por link direto.
          </p>
          {erro && (
            <p role="alert" className="text-erro">
              {erro}
            </p>
          )}
          {sucesso && <p role="status">Perfil atualizado.</p>}
          <Botao
            type="submit"
            pendente={pendente}
            disabled={!nome.trim() || (!mudouNome && !mudouCidade)}
          >
            Salvar alterações
          </Botao>
        </form>
      </div>
    </>
  );
}
