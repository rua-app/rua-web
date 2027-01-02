import { useId, useState, type ComponentProps } from "react";

import { Eye, EyeOff, Mail, LockKeyhole, UserRound } from "lucide-react";
export function Campo({
  rotulo,
  erro,
  id,
  className = "",
  "aria-describedby": descricao,
  ...atributos
}: ComponentProps<"input"> & { rotulo: string; erro?: string }) {
  const senha = atributos.type === "password";
  const [visivel, mostrar] = useState(false);
  const Icone = senha
    ? LockKeyhole
    : atributos.type === "email"
      ? Mail
      : atributos.autoComplete === "name"
        ? UserRound
        : null;
  const Olho = visivel ? EyeOff : Eye;
  const gerado = useId();
  const campo = id ?? gerado;
  const aviso = campo + "-erro";
  return (
    <div className="grid min-w-0 gap-2 text-left">
      <label className="text-sm font-semibold" htmlFor={campo}>
        {rotulo}
      </label>
      <div className="relative">
        {Icone && (
          <Icone
            size={18}
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-suave"
          />
        )}
        <input
          {...atributos}
          type={senha && visivel ? "text" : atributos.type}
          id={campo}
          aria-invalid={!!erro}
          aria-describedby={
            [descricao, erro && aviso].filter(Boolean).join(" ") || undefined
          }
          className={`min-h-12 w-full min-w-0 ${Icone ? "pl-11" : ""} ${senha ? "pr-12" : ""} rounded-xl border bg-superficie px-3 aria-invalid:border-erro ${className}`}
        />
        {senha && (
          <button
            type="button"
            aria-label={visivel ? "Ocultar senha" : "Mostrar senha"}
            onClick={() => mostrar(!visivel)}
            className="absolute top-1/2 right-1 grid size-11 -translate-y-1/2 place-items-center rounded-xl text-suave"
          >
            <Olho aria-hidden size={18} />
          </button>
        )}
      </div>
      {erro && (
        <p id={aviso} role="alert" className="text-sm text-erro">
          {erro}
        </p>
      )}
    </div>
  );
}
