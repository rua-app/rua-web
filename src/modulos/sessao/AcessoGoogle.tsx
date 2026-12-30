import { useEffect, useRef, useState } from "react";
import { api, ErroApi } from "@/compartilhado/api/cliente";
import { Botao } from "@/compartilhado/interface/Botao";
import { Municipio } from "@/modulos/municipios/Municipio";
import { carregarGoogle } from "./google";
import { iniciar } from "./sessao";

export function AcessoGoogle() {
  const cliente = import.meta.env.VITE_GOOGLE_CLIENT_ID?.trim();
  const alvo = useRef<HTMLDivElement>(null);
  const pedido = useRef<AbortController | null>(null);
  const [aviso, avisar] = useState("");
  const [identidade, guardar] = useState("");
  const [cidade, selecionar] = useState("");
  const [pendente, aguardar] = useState(false);
  function cancelar() {
    pedido.current?.abort();
    pedido.current = null;
    guardar("");
    selecionar("");
    avisar("");
    aguardar(false);
  }
  async function enviar(token: string, prefeitura?: number) {
    if (!token || pedido.current) return;
    const controle = new AbortController();
    pedido.current = controle;
    avisar("");
    aguardar(true);
    try {
      const { data } = await api.POST("/api/v1/autenticacao/google/", {
        body: { token_identidade: token, prefeitura_id: prefeitura },
        signal: controle.signal,
      });
      if (!controle.signal.aborted && data) await iniciar(data);
    } catch (e) {
      if (controle.signal.aborted) return;
      if (
        e instanceof ErroApi &&
        e.status === 400 &&
        e.campos &&
        typeof e.campos === "object" &&
        "prefeitura_id" in e.campos
      ) {
        guardar(token);
        if (prefeitura) avisar("Escolha um município ativo.");
      } else {
        guardar("");
        avisar(
          "Não foi possível entrar com o Google. Tente novamente ou use seu e-mail.",
        );
      }
    } finally {
      if (pedido.current === controle) {
        pedido.current = null;
        aguardar(false);
      }
    }
  }
  useEffect(() => {
    if (!cliente) return;
    let ativo = true;
    const elemento = alvo.current;
    let ultimo = "";
    carregarGoogle()
      .then((google) => {
        if (!ativo || !elemento) return;
        google.initialize({
          client_id: cliente,
          ux_mode: "popup",
          callback: ({ credential }) => {
            if (
              !ativo ||
              !credential ||
              credential === ultimo ||
              pedido.current
            )
              return;
            ultimo = credential;
            void enviar(credential);
          },
        });
        google.renderButton(elemento, {
          type: "standard",
          text: "continue_with",
          locale: "pt-BR",
          size: "large",
        });
      })
      .catch(() => {
        if (ativo) avisar("Google indisponível. Use o e-mail para entrar.");
      });
    return () => {
      ativo = false;
      pedido.current?.abort();
      elemento?.replaceChildren();
    };
  }, [cliente]);
  if (!cliente) return null;
  return (
    <section
      aria-label="Acesso com Google"
      className="mb-5 grid gap-3 border-b border-current/20 pb-5"
    >
      <div className="mx-auto" hidden={!!identidade || pendente} ref={alvo} />
      {pendente && <p role="status">Confirmando identidade…</p>}
      {identidade && (
        <>
          <p>Para concluir seu primeiro acesso, selecione onde você mora.</p>
          <Municipio valor={cidade} selecionar={selecionar} />
          <Botao
            disabled={!cidade}
            pendente={pendente}
            onClick={() => void enviar(identidade, Number(cidade))}
          >
            Concluir cadastro
          </Botao>
        </>
      )}
      {(identidade || pendente) && (
        <Botao secundario onClick={cancelar}>
          Cancelar
        </Botao>
      )}
      {aviso && (
        <p role="alert" className="text-erro">
          {aviso}
        </p>
      )}
    </section>
  );
}
