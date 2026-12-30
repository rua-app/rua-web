import type { ComponentProps } from "react";
import { LoaderCircle } from "lucide-react";

export function Botao({
  pendente = false,
  secundario = false,
  children,
  disabled,
  type = "button",
  className = "",
  ...atributos
}: ComponentProps<"button"> & { pendente?: boolean; secundario?: boolean }) {
  return (
    <button
      {...atributos}
      type={type}
      disabled={disabled || pendente}
      aria-busy={pendente}
      className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2 font-semibold hover:underline disabled:cursor-not-allowed disabled:opacity-70 ${secundario ? "border border-acao text-acao bg-superficie" : "bg-acao text-sobre-acao"} ${className}`}
    >
      {pendente && (
        <LoaderCircle
          className="motion-safe:animate-spin"
          aria-hidden
          size={18}
        />
      )}
      {children}
    </button>
  );
}
