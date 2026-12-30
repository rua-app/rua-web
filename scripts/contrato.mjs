import { readFile, writeFile } from "node:fs/promises";
import { argv } from "node:process";
import { URL } from "node:url";
import openapiTS, { astToString } from "openapi-typescript";
import ts from "typescript";

const origem = new URL("../docs/openapi.json", import.meta.url);
const destino = new URL(
  "../src/compartilhado/api/contrato.d.ts",
  import.meta.url,
);
const tipos =
  "// Gerado por pnpm api:gerar. Não editar manualmente.\n" +
  astToString(
    await openapiTS(origem, {
      transform(esquema) {
        if (esquema.format === "binary")
          return ts.factory.createTypeReferenceNode("Blob");
      },
    }),
  );
if (argv.includes("--verificar")) {
  if ((await readFile(destino, "utf8")) !== tipos)
    throw new Error(
      "Contrato divergente. Execute pnpm api:gerar e revise as alterações.",
    );
} else {
  await writeFile(destino, tipos);
}
