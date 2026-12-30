# rua-web

Frontend web do RUA — Registro Urbano Aberto, desenvolvido com React e TypeScript para registro, acompanhamento e gestão de demandas urbanas.

## Execução local

Use Node.js 24 e pnpm 10.34.10, fixado em package.json. Com Corepack habilitado, execute na raiz do repositório

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Abra o endereço exibido pelo Vite. Verifique `/` e `/rota/inexistente`. Na segunda tela, use Tab e Enter para voltar ao início. A página inicial é temporária e funciona sem servidor Django ou arquivo de ambiente. O exemplo de `VITE_API_URL` reserva o caminho relativo da API na mesma origem. Nenhuma requisição de API é feita nesta etapa. Variáveis VITE são públicas.

## Validação

- `pnpm check` executa typecheck, lint, format:check, test:run e build, nessa ordem. O build gera dist.
- `pnpm test:coverage` mede cobertura com Vitest e V8. Os testes usam jsdom, Testing Library e um roteador em memória.
- `pnpm test` acompanha alterações. Use `pnpm format` para aplicar a formatação e `pnpm preview` para inspecionar o build local.
- O GitHub Actions instala pelo lockfile e executa check e cobertura em PRs para main e em atualizações da main.

## Arquitetura e decisões adotadas

`src/principal.tsx` inicia a SPA e cria o roteador do navegador. `src/aplicacao/Aplicacao.tsx` associa as rotas às páginas e compartilha a estrutura visual. O alias `@/` aponta para `src/` no TypeScript, Vite e Vitest. O servidor da SPA precisa servir index.html em acessos diretos às rotas de interface.

### ADR 01 — Stack

React 19 e React Router 7 em Data Mode permitem testar a navegação com as mesmas rotas do navegador. Vite compila o projeto e o TypeScript estrito verifica tipos em uma etapa separada. Tailwind CSS 4 e Inter local evitam dependência de fontes externas em execução.

### ADR 02 — Módulos por funcionalidade

As páginas compõem experiências. Ao surgir uma funcionalidade, agrupe domínio, interface e integrações em `src/modulos/<funcionalidade>`. Extraia para `src/compartilhado` apenas o que tiver uso comum. Mantenha os testes perto do código.

### ADR 03 — Aplicação compartilhada

RUA Cidadão e RUA Gestão usam a mesma SPA para compartilhar inicialização, navegação e identidade. Isso exige separar fluxos por perfil. O Django decide permissões e isolamento municipal.

### ADR 04 — Nomenclatura

Use português brasileiro, diretórios em minúsculas sem acentos, componentes em PascalCase e funções e variáveis em camelCase. Preserve nomes definidos por bibliotecas, ferramentas e contratos externos para manter a interoperabilidade.

## Desenvolvimento

Consulte [as instruções](AGENTS.md), [o índice](TASKS.md), [o histórico](PROGRESSO.md) e [o plano oficial](docs/RUA_web_Plano_de_Tarefas.pdf). O índice indica a página de cada tarefa e suas dependências.
