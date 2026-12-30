import { CircleAlert, Inbox, LoaderCircle } from "lucide-react";
import { Botao } from "./Botao";

export function Estado({
  tipo,
  mensagem,
  tentarNovamente,
}: {
  tipo: "erro" | "vazio" | "carregando";
  mensagem: string;
  tentarNovamente?: () => void;
}) {
  const Icone = { erro: CircleAlert, vazio: Inbox, carregando: LoaderCircle }[
    tipo
  ];
  return (
    <div
      role={tipo === "erro" ? "alert" : "status"}
      className="grid justify-items-center gap-3 rounded-xl bg-superficie p-5 text-center"
    >
      <Icone
        aria-hidden
        className={
          tipo === "carregando"
            ? "motion-safe:animate-spin text-acao"
            : tipo === "erro"
              ? "text-erro"
              : "text-acao"
        }
      />
      <p>{mensagem}</p>
      {tipo === "erro" && tentarNovamente && (
        <Botao onClick={tentarNovamente}>Tentar novamente</Botao>
      )}
    </div>
  );
}
