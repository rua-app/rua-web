import { useState, useId, useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Botao } from "@/compartilhado/interface/Botao";
import { validar, enviarFotos, type Foto, type Origem } from "./anexos";
import { Previa } from "./Galeria";

export function useFotos() {
  const [fotos, definir] = useState<Foto[]>([]);
  const [enviando, aguardar] = useState(false);
  const pedido = useRef<AbortController | null>(null);
  const consultas = useQueryClient();
  useEffect(() => () => pedido.current?.abort(), []);
  async function enviar(origem: Origem, id: number) {
    if (pedido.current) return;
    const controle = new AbortController();
    pedido.current = controle;
    aguardar(true);
    try {
      definir(await enviarFotos(fotos, origem, id, consultas, controle.signal));
    } catch (e) {
      if (!controle.signal.aborted) throw e;
    } finally {
      aguardar(false);
      pedido.current = null;
    }
  }
  return { fotos, definir, enviar, enviando };
}
export function SeletorFotos({
  controle,
  bloqueado = false,
}: {
  controle: ReturnType<typeof useFotos>;
  bloqueado?: boolean;
}) {
  const { fotos, definir, enviando } = controle;
  const id = useId();
  const [erros, avisar] = useState<string[]>([]);
  function adicionar(arquivos: File[]) {
    const mensagens: string[] = [];
    const proximas = [...fotos];
    for (const arquivo of arquivos) {
      const erro =
        validar(arquivo) ??
        (proximas.length >= 5 ? "Limite de cinco fotos." : undefined);
      if (erro) mensagens.push(arquivo.name + ": " + erro);
      else proximas.push({ arquivo });
    }
    avisar(mensagens);
    definir(proximas);
  }
  return (
    <fieldset disabled={enviando} className="grid min-w-0 gap-3">
      <legend className="mb-2 font-semibold">Fotos</legend>
      {!bloqueado && (
        <>
          <label htmlFor={id}>
            Até 5 fotos JPEG ou PNG estáticas, até 5 MiB e 12 milhões de pixels
            cada.
          </label>
          <input
            id={id}
            className="w-full py-2 file:mr-2 file:rounded-xl file:bg-acao file:p-3 file:text-sobre-acao"
            type="file"
            multiple
            accept="image/jpeg,image/png"
            onChange={(e) => {
              adicionar(Array.from(e.target.files ?? []));
              e.target.value = "";
            }}
          />
          {erros.length > 0 && (
            <p className="text-erro" role="alert">
              {erros.join(" ")}
            </p>
          )}
        </>
      )}
      {fotos.map(({ arquivo, motivo, resultado }, i) => (
        <div key={arquivo.name + i} className="grid gap-2 wrap-anywhere">
          <Previa arquivo={arquivo} descricao={"Prévia de " + arquivo.name} />
          <span>
            {arquivo.name}
            {resultado === "enviada" ? " — enviada" : ""}
          </span>
          {motivo && (
            <span role="alert" className="text-erro">
              {motivo}
            </span>
          )}
          {!bloqueado && !resultado && (
            <Botao
              secundario
              onClick={() => definir(fotos.filter((_, j) => i !== j))}
            >
              Remover {arquivo.name}
            </Botao>
          )}
        </div>
      ))}
      {enviando && <p role="status">Enviando fotos…</p>}
    </fieldset>
  );
}
