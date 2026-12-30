import { useRef, useState } from "react";
import { LocateFixed } from "lucide-react";
import { z } from "zod";
import { Campo } from "@/compartilhado/interface/Campo";
import { Botao } from "@/compartilhado/interface/Botao";

export const endereco = z
  .object({
    endereco: z
      .string()
      .trim()
      .min(1, "Informe o endereço ou trecho.")
      .max(255, "Use até 255 caracteres."),
    bairro: z.string().trim().max(100, "Use até 100 caracteres.").optional(),
    referencia: z
      .string()
      .trim()
      .max(255, "Use até 255 caracteres.")
      .optional(),
    cep: z
      .string()
      .trim()
      .regex(/^(?:\d{5}-?\d{3})?$/, "Informe os oito dígitos do CEP.")
      .transform((v) => v.replace("-", ""))
      .optional(),
    latitude: z.number().min(-90).max(90).optional(),
    longitude: z.number().min(-180).max(180).optional(),
  })
  .refine((v) => (v.latitude === undefined) === (v.longitude === undefined), {
    message: "Informe as duas coordenadas.",
  });
export type Localizacao = z.input<typeof endereco>;
export type ErrosEndereco = Partial<Record<keyof Localizacao, string>>;
interface Propriedades {
  valor: Localizacao;
  alterar: (valor: Localizacao) => void;
  erros?: ErrosEndereco;
}
export function Endereco({ valor, alterar, erros }: Propriedades) {
  const [buscando, aguardar] = useState(false);
  const [aviso, avisar] = useState("");
  const atual = useRef(valor);
  const pedido = useRef(0);
  function editar(campos: Partial<Localizacao>) {
    atual.current = { ...valor, ...campos };
    alterar(atual.current);
  }
  function localizar() {
    if (!navigator.geolocation) {
      avisar("Localização indisponível. Continue com o endereço.");
      return;
    }
    atual.current = valor;
    const numero = ++pedido.current;
    aguardar(true);
    avisar("");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        if (numero !== pedido.current) return;
        aguardar(false);
        alterar({
          ...atual.current,
          latitude: Number(coords.latitude.toFixed(6)),
          longitude: Number(coords.longitude.toFixed(6)),
        });
      },
      (erro) => {
        if (numero !== pedido.current) return;
        aguardar(false);
        avisar(
          erro.code === 1
            ? "Permissão negada. Continue com o endereço."
            : "Localização indisponível. Continue com o endereço.",
        );
      },
      { timeout: 10000 },
    );
  }
  return (
    <fieldset className="grid min-w-0 gap-4">
      <legend className="mb-4 text-xl font-bold">Onde fica?</legend>
      <Campo
        rotulo="Endereço ou trecho"
        required
        maxLength={255}
        value={valor.endereco}
        onChange={(e) => editar({ endereco: e.target.value })}
        erro={erros?.endereco}
      />
      <Campo
        rotulo="Ponto de referência"
        maxLength={255}
        value={valor.referencia ?? ""}
        onChange={(e) => editar({ referencia: e.target.value })}
        erro={erros?.referencia}
      />
      <div className="grid grid-cols-2 gap-3">
        <Campo
          rotulo="Bairro"
          maxLength={100}
          value={valor.bairro ?? ""}
          onChange={(e) => editar({ bairro: e.target.value })}
          erro={erros?.bairro}
        />
        <Campo
          rotulo="CEP"
          inputMode="numeric"
          placeholder="00000-000"
          maxLength={9}
          value={valor.cep ?? ""}
          onChange={(e) => editar({ cep: e.target.value })}
          erro={erros?.cep}
        />
      </div>
      <p className="text-sm">
        A posição do dispositivo é opcional. Use somente se estiver no local do
        problema.
      </p>
      {valor.latitude !== undefined ? (
        <>
          <p role="status">
            Posição selecionada · {valor.latitude}, {valor.longitude}
          </p>
          <Botao
            secundario
            onClick={() =>
              editar({ latitude: undefined, longitude: undefined })
            }
          >
            Remover posição
          </Botao>
        </>
      ) : (
        <Botao secundario pendente={buscando} onClick={localizar}>
          <LocateFixed aria-hidden size={18} />
          {buscando ? "Localizando…" : "Usar minha posição"}
        </Botao>
      )}
      {buscando && (
        <Botao
          secundario
          onClick={() => {
            pedido.current++;
            aguardar(false);
          }}
        >
          Cancelar localização
        </Botao>
      )}
      {aviso && <p role="status">{aviso}</p>}
    </fieldset>
  );
}
