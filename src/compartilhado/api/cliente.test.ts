// @vitest-environment node
import { http, HttpResponse, delay } from "msw";
import { setupServer } from "msw/node";
import { beforeAll, afterAll, afterEach, expect, it } from "vitest";
import { criarClienteApi } from "./cliente";

const servidor = setupServer();
const origem = "http://rua.test";
const caminho = "/api/v1/municipios/";
const cliente = () => criarClienteApi("/api/v1/", origem);
beforeAll(() => servidor.listen({ onUnhandledFrame: "error" }));
afterEach(() => servidor.resetHandlers());
afterAll(() => servidor.close());

it("mantém a paginação e envia os filtros sem duplicar a versão", async () => {
  const pagina = {
    count: 1,
    next: null,
    previous: null,
    results: [{ id: 1, municipio: "Fortaleza", uf: "CE" }],
  };
  servidor.use(
    http.get(origem + caminho, ({ request }) => {
      const parametros = new URL(request.url).searchParams;
      expect(Object.fromEntries(parametros)).toEqual({
        page: "1",
        tamanho: "20",
        busca: "Fortaleza",
      });
      return HttpResponse.json(pagina);
    }),
  );
  const { data } = await cliente().GET(caminho, {
    params: { query: { page: 1, tamanho: 20, busca: "Fortaleza" } },
  });
  expect(data).toEqual(pagina);
});
it("mantém a saúde fora do prefixo da API", async () => {
  servidor.use(
    http.get(origem + "/saude/", () => HttpResponse.json({ estado: "ok" })),
  );
  expect((await cliente().GET("/saude/")).data).toEqual({ estado: "ok" });
});
it("preserva erros por campo", async () => {
  const campos = { email: ["Endereço inválido."] };
  servidor.use(
    http.post(origem + "/api/v1/autenticacao/entrar/", () =>
      HttpResponse.json({ erro: "Dados inválidos.", campos }, { status: 400 }),
    ),
  );
  await expect(
    cliente().POST("/api/v1/autenticacao/entrar/", {
      body: { email: "invalido", senha: "teste" },
    }),
  ).rejects.toMatchObject({ status: 400, message: "Dados inválidos.", campos });
});
it("não expõe o HTML do proxy", async () => {
  servidor.use(
    http.get(origem + caminho, () =>
      HttpResponse.html("<h1>Proxy</h1>", { status: 502 }),
    ),
  );
  await expect(cliente().GET(caminho)).rejects.toMatchObject({
    status: 502,
    message: "Não foi possível concluir a solicitação.",
  });
});
it("propaga cancelamento sem convertê-lo em erro HTTP", async () => {
  const controle = new AbortController();
  servidor.use(
    http.get(origem + caminho, async () => {
      controle.abort();
      await delay(10);
      return HttpResponse.json({});
    }),
  );
  await expect(
    cliente().GET(caminho, { signal: controle.signal }),
  ).rejects.toMatchObject({ name: "AbortError" });
});
