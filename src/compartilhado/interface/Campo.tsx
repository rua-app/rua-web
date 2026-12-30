import { useId, type ComponentProps } from "react";

export function Campo({
  rotulo,
  erro,
  id,
  className = "",
  "aria-describedby": descricao,
  ...atributos
}: ComponentProps<"input"> & { rotulo: string; erro?: string }) {
  const gerado = useId();
  const campo = id ?? gerado;
  const aviso = campo + "-erro";
  return (
    <div className="grid gap-2 text-left">
      <label className="text-sm font-semibold" htmlFor={campo}>
        {rotulo}
      </label>
      <input
        {...atributos}
        id={campo}
        aria-invalid={!!erro}
        aria-describedby={
          [descricao, erro && aviso].filter(Boolean).join(" ") || undefined
        }
        className={`min-h-11 w-full rounded-xl border bg-superficie px-3 aria-invalid:border-erro ${className}`}
      />
      {erro && (
        <p id={aviso} role="alert" className="text-sm text-erro">
          {erro}
        </p>
      )}
    </div>
  );
}
