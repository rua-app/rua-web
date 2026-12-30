import { useRef, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
import { CheckCircle } from "lucide-react";
import { Botao } from "@/compartilhado/interface/Botao";
import { Campo } from "@/compartilhado/interface/Campo";
import { Estado } from "@/compartilhado/interface/Estado";
import { ErroApi } from "@/compartilhado/api/cliente";
import { useSessao, clientePrivado } from "@/modulos/sessao/sessao";
import { useCategorias } from "@/modulos/chamados/FiltrosCidade";
import {
  endereco,
  Endereco,
  type Localizacao,
  type ErrosEndereco,
} from "@/modulos/chamados/Endereco";
import { SeletorFotos, useFotos } from "@/modulos/anexos/SeletorFotos";

export function Registro() {
  const { conta } = useSessao();
  return conta?.prefeitura ? (
    <Formulario municipioId={conta.prefeitura.id} />
  ) : (
    <Estado tipo="erro" mensagem="Município indisponível." />
  );
}
function Formulario({ municipioId }: { municipioId: number }) {
  const categorias = useCategorias(municipioId);
  const consultas = useQueryClient();
  const fotos = useFotos();
  const [parametros, definir] = useSearchParams();
  const segunda = parametros.get("etapa") === "2";
  const [local, alterar] = useState<Localizacao>({ endereco: "" });
  const [erros, validar] = useState<ErrosEndereco>({});
  const [aviso, avisar] = useState("");
  const [pendente, aguardar] = useState(false);
  const [protocolo, confirmar] = useState<number>();
  const [incerto, verificar] = useState(false);
  const bloqueado = useRef(false);
  const [titulo, nomear] = useState("");

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (bloqueado.current) return;
    avisar("");
    const dados = new FormData(evento.currentTarget);
    const categoria_id = Number(dados.get("categoria"));
    const descricao = String(dados.get("descricao") ?? "").trim();
    const visibilidade = dados.get("visibilidade");
    if (!categoria_id || !titulo.trim() || !descricao || !visibilidade) {
      definir({}, { replace: true });
      avisar("Informe categoria, título, descrição e visibilidade.");
      return;
    }
    if (!segunda && !window.matchMedia("(min-width: 64rem)").matches) {
      definir({ etapa: "2" });
      return;
    }
    const validacao = endereco.safeParse(local);
    if (!validacao.success) {
      const campos: ErrosEndereco = {};
      for (const item of validacao.error.issues)
        campos[item.path[0] as keyof Localizacao] = item.message;
      validar(campos);
      return;
    }
    validar({});
    bloqueado.current = true;
    aguardar(true);
    try {
      const { data } = await clientePrivado().POST("/api/v1/chamados/", {
        body: {
          titulo: titulo.trim(),
          descricao,
          categoria_id,
          publico: visibilidade === "publico",
          localizacao: validacao.data,
        },
      });
      if (!data) throw new Error();
      confirmar(data.id);
      void consultas.invalidateQueries({ queryKey: ["chamados"] });
      if (fotos.fotos.length) await fotos.enviar("chamados", data.id);
    } catch (e) {
      if (e instanceof ErroApi && e.status < 500) {
        bloqueado.current = false;
        if (
          e.campos &&
          typeof e.campos === "object" &&
          "categoria_id" in e.campos
        ) {
          avisar(String(e.campos.categoria_id));
          definir({}, { replace: true });
          void categorias.refetch();
        } else avisar(e.message);
      } else verificar(true);
    } finally {
      aguardar(false);
    }
  }
  if (protocolo)
    return (
      <section className="mx-auto grid max-w-lg justify-items-center gap-5 rounded-2xl bg-superficie p-6 text-center shadow-sm">
        <CheckCircle aria-hidden className="text-acao" size={56} />
        <h1 className="text-2xl font-bold">Chamado registrado</h1>
        <p className="text-xl font-bold text-acao">Protocolo #{protocolo}</p>
        <p className="wrap-anywhere">{titulo}</p>
        <p>{local.endereco}</p>
        {!!fotos.fotos.length && <SeletorFotos controle={fotos} bloqueado />}
        {fotos.fotos.some((f) => f.resultado === "repetir") && (
          <Botao
            pendente={fotos.enviando}
            onClick={() => void fotos.enviar("chamados", protocolo)}
          >
            Reenviar fotos pendentes
          </Botao>
        )}
        {!fotos.enviando && (
          <Link
            className="rounded-xl bg-acao px-5 py-3 font-semibold text-sobre-acao"
            to={"/cidadao/chamados/" + protocolo}
            replace
          >
            Ver chamado
          </Link>
        )}
        <Link to="/cidadao" replace className="font-semibold text-acao">
          Ir para o início
        </Link>
      </section>
    );
  if (categorias.isError)
    return (
      <Estado
        tipo="erro"
        mensagem="Categorias indisponíveis."
        tentarNovamente={() => void categorias.refetch()}
      />
    );
  if (!categorias.data)
    return <Estado tipo="carregando" mensagem="Consultando categorias…" />;
  if (!categorias.data.length)
    return (
      <Estado
        tipo="vazio"
        mensagem="Nenhuma categoria disponível no município."
      />
    );
  return (
    <>
      <h1 className="mb-5 text-2xl font-bold">Registrar problema</h1>
      <p className="mb-4 text-sm font-bold text-acao lg:hidden">
        Etapa {segunda ? 2 : 1} de 2
      </p>
      {aviso && (
        <p role="alert" className="mb-4 text-erro">
          {aviso}
        </p>
      )}
      {incerto && (
        <p role="alert" className="mb-5">
          Não foi possível confirmar o envio.{" "}
          <Link className="font-semibold text-acao underline" to="/cidadao">
            Confira a lista antes de registrar novamente.
          </Link>
        </p>
      )}
      <form noValidate onSubmit={enviar}>
        <fieldset
          disabled={pendente || incerto}
          className="grid min-w-0 items-start gap-5 lg:grid-cols-2"
        >
          <div
            className={`rounded-2xl bg-superficie p-5 shadow-sm lg:grid gap-4 ${segunda ? "hidden" : "grid"}`}
          >
            <h2 className="text-xl font-bold">O que aconteceu?</h2>
            <label className="grid gap-2 text-sm font-semibold">
              Categoria
              <select
                className="min-h-11 w-full rounded-xl border bg-superficie px-3"
                name="categoria"
                required
              >
                <option value="">Selecione a categoria</option>
                {categorias.data.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nome}
                  </option>
                ))}
              </select>
            </label>
            <Campo
              rotulo="Título"
              required
              maxLength={160}
              value={titulo}
              onChange={(e) => nomear(e.target.value)}
            />
            <label className="grid gap-2 text-sm font-semibold">
              Descrição
              <textarea
                className="rounded-xl border p-3 text-base font-normal"
                rows={4}
                required
                name="descricao"
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              Visibilidade
              <select
                className="min-h-11 rounded-xl border bg-superficie px-3"
                required
                name="visibilidade"
              >
                <option value="">Escolha a visibilidade</option>
                <option value="privado">Privado</option>
                <option value="publico">Público na cidade</option>
              </select>
            </label>
            <SeletorFotos controle={fotos} />
            <Botao className="lg:hidden" type="submit">
              Informar endereço
            </Botao>
          </div>
          <div
            className={`rounded-2xl bg-superficie p-5 shadow-sm lg:grid gap-4 ${segunda ? "grid" : "hidden"}`}
          >
            <Botao
              secundario
              className="lg:hidden"
              onClick={() => definir({}, { replace: true })}
            >
              Voltar
            </Botao>
            <Endereco valor={local} alterar={alterar} erros={erros} />
            <p className="text-sm">
              O município de residência e a categoria determinam a secretaria
              responsável.
            </p>
            <Botao type="submit" pendente={pendente}>
              Enviar chamado
            </Botao>
          </div>
        </fieldset>
      </form>
    </>
  );
}
