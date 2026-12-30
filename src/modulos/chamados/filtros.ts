import { z } from "zod";
import { situacoes } from "./CartaoChamado";
const inteiro = z
  .string()
  .regex(/^[1-9]\d*$/)
  .transform(Number)
  .pipe(z.int().positive());
export const filtros = z
  .object({
    page: inteiro.optional(),
    status: z.enum(situacoesChaves()).optional(),
    categoria: inteiro.optional(),
    inicio: z.iso.date().optional(),
    fim: z.iso.date().optional(),
  })
  .refine(
    (f) => f.fim !== "9999-12-31" && (!f.inicio || !f.fim || f.inicio <= f.fim),
  );
function situacoesChaves() {
  return Object.keys(situacoes) as (keyof typeof situacoes)[];
}
export type Filtros = z.infer<typeof filtros>;
export function lerFiltros(parametros: URLSearchParams) {
  const dados = Object.fromEntries(parametros);
  if (parametros.size !== Object.keys(dados).length) return null;
  return filtros.safeParse(dados).data ?? null;
}
