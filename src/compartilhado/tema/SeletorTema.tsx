import { useLayoutEffect, useState } from "react";

const temas = { sistema: "Sistema", claro: "Claro", escuro: "Escuro" };
type Tema = keyof typeof temas;
const chave = "rua.tema";

function lerTema(): Tema {
  try {
    const tema = localStorage.getItem(chave);
    if (tema === "claro" || tema === "escuro") return tema;
  } catch {
    /* O navegador pode bloquear o armazenamento. */
  }
  return "sistema";
}

export function SeletorTema() {
  const [tema, definirTema] = useState(lerTema);
  useLayoutEffect(() => {
    const raiz = document.documentElement;
    const sistema = window.matchMedia?.("(prefers-color-scheme: dark)");
    function aplicar() {
      raiz.dataset.tema =
        tema === "sistema" ? (sistema?.matches ? "escuro" : "claro") : tema;
    }
    aplicar();
    if (tema === "sistema") sistema?.addEventListener("change", aplicar);
    return () => sistema?.removeEventListener("change", aplicar);
  }, [tema]);
  function selecionar(valor: Tema) {
    definirTema(valor);
    try {
      localStorage.setItem(chave, valor);
    } catch {
      /* A escolha continua ativa nesta página. */
    }
  }
  return (
    <label className="inline-flex items-center gap-2 text-sm font-medium">
      Tema
      <select
        className="min-h-11 rounded-xl border border-acao bg-superficie px-3 text-acao"
        value={tema}
        onChange={(evento) => selecionar(evento.target.value as Tema)}
      >
        {Object.entries(temas).map(([valor, nome]) => (
          <option key={valor} value={valor}>
            {nome}
          </option>
        ))}
      </select>
    </label>
  );
}
