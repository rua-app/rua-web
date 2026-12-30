export interface IdentidadeGoogle {
  initialize(opcoes: {
    client_id: string;
    callback: (resposta: { credential: string }) => void;
    ux_mode: "popup";
  }): void;
  renderButton(
    elemento: HTMLElement,
    opcoes: {
      type: "standard";
      text: "continue_with";
      locale: "pt-BR";
      size: "large";
    },
  ): void;
}

declare global {
  interface Window {
    google?: { accounts: { id: IdentidadeGoogle } };
  }
}

let carregamento: Promise<IdentidadeGoogle> | undefined;
export function carregarGoogle() {
  if (window.google?.accounts.id)
    return Promise.resolve(window.google.accounts.id);
  carregamento ??= new Promise<IdentidadeGoogle>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.onload = () =>
      window.google?.accounts.id
        ? resolve(window.google.accounts.id)
        : reject(new Error());
    script.onerror = () => reject(new Error());
    document.head.append(script);
  }).catch((erro) => {
    carregamento = undefined;
    throw erro;
  });
  return carregamento;
}
