import type { ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { Botao } from "./Botao";

export function Dialogo({
  acionador,
  titulo,
  descricao,
  children,
}: {
  acionador: string;
  titulo: string;
  descricao: string;
  children: ReactNode;
}) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <Botao secundario>{acionador}</Botao>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/60" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 grid max-h-[90dvh] w-[min(90vw,30rem)] -translate-1/2 gap-4 overflow-auto rounded-2xl bg-superficie p-6">
          <Dialog.Title className="pr-12 text-xl font-bold">
            {titulo}
          </Dialog.Title>
          <Dialog.Description>{descricao}</Dialog.Description>
          {children}
          <Dialog.Close
            aria-label="Fechar"
            className="absolute right-3 top-3 grid size-11 place-items-center rounded-xl text-acao"
          >
            <X aria-hidden />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
