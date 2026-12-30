// @vitest-environment node
import { beforeAll, afterAll, afterEach, expect, it, vi } from "vitest";
import { setupServer } from "msw/node";
import { http, HttpResponse } from "msw";
import {
  iniciar,
  entrar,
  restaurar,
  sair,
  consultas,
  clientePrivado,
  atualizarPerfil,
} from "./sessao";

const servidor = setupServer();
it("apaga consultas municipais somente depois da confirmação do servidor", async () => {
  servidor.use(
    http.get(base + "contas/eu/", () => HttpResponse.json(conta)),
    http.patch(base + "contas/eu/", async ({ request }) => {
      const dados = (await request.json()) as { prefeitura_id: number };
      return dados.prefeitura_id === 3
        ? HttpResponse.json({
            ...conta,
            prefeitura: { id: 3, municipio: "Goiânia", uf: "GO" },
          })
        : HttpResponse.json({ erro: "Recusada" }, { status: 400 });
    }),
  );
  await iniciar(tokens);
  consultas.setQueryData(["chamados"], [1]);
  await expect(atualizarPerfil({ prefeitura_id: 4 })).rejects.toMatchObject({
    status: 400,
  });
  expect(consultas.getQueryData(["chamados"])).toEqual([1]);
  await expect(atualizarPerfil({ prefeitura_id: 3 })).resolves.toBe(true);
  expect(consultas.getQueryData(["chamados"])).toBeUndefined();
});
const base = "http://localhost/api/v1/";
const tokens = { acesso: "acesso-1", renovacao: "renovacao-1" };
const novos = { acesso: "acesso-2", renovacao: "renovacao-2" };
const conta = {
  id: 1,
  nome: "Ana",
  email: "ana@example.org",
  perfil: "cidadao",
  prefeitura: null,
};
const chave = "rua.sessao";
const dados = new Map<string, string>();
beforeAll(() => {
  vi.stubGlobal("window", { location: { origin: "http://localhost" } });
  vi.stubGlobal("sessionStorage", {
    getItem: (k: string) => dados.get(k),
    setItem: (k: string, v: string) => dados.set(k, v),
    removeItem: (k: string) => dados.delete(k),
  });
  servidor.listen({ onUnhandledFrame: "error" });
});
afterEach(async () => {
  servidor.use(
    http.post(
      base + "autenticacao/sair/",
      () => new HttpResponse(null, { status: 204 }),
    ),
  );
  await sair();
  servidor.resetHandlers();
});
afterAll(() => {
  servidor.close();
  vi.unstubAllGlobals();
});

it("recusa credenciais inválidas sem criar sessão", async () => {
  servidor.use(
    http.post(base + "autenticacao/entrar/", () =>
      HttpResponse.json({ erro: "Inválida" }, { status: 401 }),
    ),
  );
  await expect(entrar(conta.email, "errada")).rejects.toMatchObject({
    status: 401,
  });
  expect(dados.size).toBe(0);
});
it("restaura e serializa a renovação, saindo com o token mais recente", async () => {
  let renovacoes = 0;
  let saida: unknown;
  servidor.use(
    http.get(base + "contas/eu/", () => HttpResponse.json(conta)),
    http.get(base + "notificacoes/", ({ request }) =>
      request.headers.get("Authorization") === "Bearer acesso-2"
        ? HttpResponse.json({
            count: 0,
            next: null,
            previous: null,
            results: [],
          })
        : HttpResponse.json({ erro: "Expirado" }, { status: 401 }),
    ),
    http.post(base + "autenticacao/renovar/", () => {
      renovacoes++;
      return HttpResponse.json(novos);
    }),
    http.post(base + "autenticacao/sair/", async ({ request }) => {
      saida = await request.json();
      return new HttpResponse(null, { status: 204 });
    }),
  );
  dados.set(chave, JSON.stringify(tokens));
  await restaurar();
  await Promise.all(
    [1, 2].map(() => clientePrivado().GET("/api/v1/notificacoes/")),
  );
  expect(renovacoes).toBe(1);
  expect(dados.get(chave)).toBe(JSON.stringify(novos));
  await sair();
  expect(saida).toEqual({ renovacao: novos.renovacao });
  expect(dados.size).toBe(0);
  expect(() => clientePrivado()).toThrow();
});
it("descarta o cache quando a renovação expira", async () => {
  servidor.use(
    http.get(base + "contas/eu/", () => HttpResponse.json(conta)),
    http.get(base + "notificacoes/", () =>
      HttpResponse.json({ erro: "Expirada" }, { status: 401 }),
    ),
    http.post(base + "autenticacao/renovar/", () =>
      HttpResponse.json({ erro: "Expirada" }, { status: 401 }),
    ),
  );
  await iniciar(tokens);
  consultas.setQueryData(["privado"], "restrito");
  await expect(
    clientePrivado().GET("/api/v1/notificacoes/"),
  ).rejects.toMatchObject({ status: 401 });
  expect(consultas.getQueryData(["privado"])).toBeUndefined();
  expect(dados.size).toBe(0);
  expect(() => clientePrivado()).toThrow();
});
it("isola o cliente e o cache na troca de conta", async () => {
  servidor.use(
    http.get(base + "contas/eu/", ({ request }) =>
      HttpResponse.json(
        request.headers.get("Authorization") === "Bearer acesso-1"
          ? conta
          : { ...conta, id: 2, nome: "Bia" },
      ),
    ),
  );
  await iniciar(tokens);
  const anterior = clientePrivado();
  consultas.setQueryData(["privado"], 1);
  await iniciar(novos);
  expect(consultas.getQueryData(["privado"])).toBeUndefined();
  await expect(anterior.GET("/api/v1/contas/eu/")).rejects.toMatchObject({
    name: "AbortError",
  });
  expect((await clientePrivado().GET("/api/v1/contas/eu/")).data?.id).toBe(2);
});
