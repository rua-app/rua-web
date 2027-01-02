import { useSessao } from "@/modulos/sessao/sessao";
import { FiltrosCidade } from "@/modulos/chamados/FiltrosCidade";
import { Estado } from "@/compartilhado/interface/Estado";
import {
  ClipboardList,
  ChevronRight,
  ArrowUpRight,
  Map,
  MapPin,
  Plus,
} from "lucide-react";
import cidade from "@/cidade.jpeg";
import { Link } from "react-router";

export function InicioCidadao() {
  const { conta } = useSessao();
  if (!conta?.prefeitura)
    return (
      <Estado tipo="vazio" mensagem="Município de residência indisponível." />
    );
  return (
    <>
      <div className="relative mb-7 hidden overflow-hidden rounded-3xl bg-[#e6f4ff] p-8 lg:block">
        <img
          alt=""
          src={cidade}
          className="absolute inset-y-0 right-0 h-full w-[64%] object-cover mask-l-from-66%"
        />
        <div className="relative w-1/2 wrap-anywhere">
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-blue-700">
            <MapPin aria-hidden size={18} />
            {conta.prefeitura.municipio} / {conta.prefeitura.uf}
          </p>
          <p className="mt-4 text-[2.625rem] leading-tight font-bold tracking-tight">
            Olá, {conta.nome.trim().split(" ")[0]}!
          </p>
          <p className="mt-2 text-lg">O que está acontecendo na sua rua?</p>
          <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold">
            <Link
              className="flex items-center gap-2 rounded-xl bg-acao px-5 py-3.5 text-white hover:bg-blue-700"
              to="/cidadao/registrar"
            >
              <Plus size={18} aria-hidden /> Registrar problema
            </Link>
            <Link
              className="flex items-center gap-2 rounded-xl border border-linha bg-white px-5 py-3 hover:text-acao"
              to="/cidadao/mapa"
            >
              <Map aria-hidden size={18} />
              Abrir mapa
            </Link>
          </div>
        </div>
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        <section>
          <h1 className="mb-4 text-2xl font-bold tracking-tight lg:sr-only">
            Chamados da cidade
          </h1>
          <FiltrosCidade
            key={conta.prefeitura.id}
            contaId={conta.id}
            municipioId={conta.prefeitura.id}
          />
        </section>
        <aside className="hidden lg:block">
          <Link
            to="/cidadao/mapa"
            className="block rounded-3xl border border-linha p-3 shadow-sm hover:shadow-md"
          >
            <span className="mb-4 flex items-center justify-between px-2 pt-1 text-xl font-bold">
              Mapa da cidade <ArrowUpRight aria-hidden className="text-acao" />
            </span>
            <svg
              aria-hidden
              viewBox="0 0 420 205"
              className="w-full rounded-2xl bg-[#e6ecf6]"
            >
              <defs>
                <pattern
                  id="quadras"
                  width="76"
                  height="54"
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(-17)"
                >
                  <path
                    d="M0 0H76V54H0Z M32 0V54M32 24H76"
                    fill="none"
                    stroke="white"
                    strokeWidth="5"
                  />
                </pattern>
              </defs>
              <path fill="url(#quadras)" d="M0 0h420v205H0z" />
              <path
                d="M0 21L62 0L87 81L22 100Z M309 32L417 2L420 55L320 86Z M240 144L309 122L327 181L260 202Z"
                fill="#bcebd6"
              />
              <path
                d="M-10 150Q94 180 157 141T297 106T432 61"
                fill="none"
                stroke="#99dfed"
                strokeWidth="19"
              />
              {[
                "M-20 98L230 21L265 92L425 180",
                "M64 213L130 97L321 -12",
                "M0 9L160 71L200 219",
              ].map((d) => (
                <g key={d} fill="none">
                  <path d={d} stroke="white" strokeWidth="11" />
                  <path d={d} stroke="#ffdaa2" strokeWidth="3" />
                </g>
              ))}
              <circle cx="210" cy="102" r="35" fill="white" />
              <circle cx="210" cy="102" r="30" fill="var(--color-acao)" />
              <Map x="194" y="86" size={32} color="white" />
            </svg>
          </Link>
          <Link
            className="mt-4 flex gap-4 items-center p-5 rounded-3xl border border-linha shadow-sm hover:shadow-md font-semibold"
            to="/cidadao/meus?aba=acompanho"
          >
            <ClipboardList aria-hidden className="text-acao" />
            Chamados que acompanho
            <ChevronRight aria-hidden className="ml-auto text-acao" />
          </Link>
        </aside>
      </div>
    </>
  );
}
