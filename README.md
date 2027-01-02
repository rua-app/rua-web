# rua-web

Frontend web do RUA — Registro Urbano Aberto, desenvolvido com React e TypeScript para registro, acompanhamento e gestão de demandas urbanas.

## Execução local

Use Node.js 24 e pnpm 10.34.10, fixado em package.json. Com Corepack habilitado, execute na raiz do repositório

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Abra o endereço exibido pelo Vite. O login em `/` requer o Django para autenticar. Confira o retorno por teclado em `/rota/inexistente`. Variáveis VITE são públicas.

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

## Contrato e cliente HTTP

A cópia em docs/openapi.json corresponde ao [esquema do backend em 8012e8a](https://github.com/rua-app/rua-monolito/blob/8012e8af504ec77c8421f8004e66b8a8369a1c5d/docs/openapi.json). Ao atualizar, copie o arquivo da revisão conferida, registre a origem, rode `pnpm api:gerar` e revise o diff. A CI usa `pnpm api:verificar` para comparar os tipos com o esquema local sem rede.

Use `api` de `@/compartilhado/api/cliente` com os caminhos completos do contrato e o signal da consulta. O proxy do Vite envia /api/v1/ e /saude/ para 127.0.0.1:8000. VITE_API_URL aceita /api/v1/ ou uma URL HTTP(S) terminada nesse caminho. Prefira a mesma origem porque o Django não habilita CORS.

- Sessão usa Authorization Bearer com o token de acesso. Renovação e saída usam o token de renovação. O cliente base não gerencia sessão.
- Listas usam page e tamanho (20 por padrão, máximo 100), com count, next, previous e results. ErroApi mantém status, mensagem e campos quando disponíveis. Cancelamentos e falhas de rede são propagados. Consultas e mutações não repetem falhas automaticamente.
- Imagens exigem download autenticado. O detalhe do chamado não enumera os IDs das imagens. Notificações não têm stream nem push.
- Administração dispõe de órgãos, categorias e indicadores. O esquema não expõe listagem de usuários ou consulta de auditoria.

## Identidade visual

Use as cores semânticas fundo, superficie, texto, acao e sobre-acao em classes Tailwind. A escala de espaçamento parte de 4 px e a tipografia Inter usa rem. O foco de teclado tem contorno de 3 px e afastamento de 4 px. O RUA usa apenas o tema claro, independentemente da preferência do dispositivo. O CSS respeita prefers-reduced-motion.

## Componentes acessíveis

Em src/compartilhado/interface, Campo associa o rótulo e o erro ao input. Botao usa type button por padrão e desabilita a ação quando pendente. Dialogo exige título e descrição e usa o gerenciamento de foco do Radix. Estado anuncia vazio e carregamento com status e falhas com alert. A ação de repetir é opcional.

## Navegação

EstruturaAcesso recebe as páginas públicas. EstruturaInterna organiza o cabeçalho, a área rolável e os destinos de Cidadão ou Gestão. A navegação inferior passa à lateral em 64rem. Cada destino recebe caminho, nome e ícone. Use carregamento sob demanda para as páginas e mantenha a autorização no backend.

## Sessão

O login em / consulta o perfil antes de abrir /cidadao, /secretaria, /prefeitura ou /administracao. O par JWT fica em sessionStorage para sobreviver à recarga da aba. Scripts da mesma origem têm acesso ao armazenamento. Se o navegador o bloquear, a sessão fica em memória.

Use clientePrivado() para dados da conta. O cliente aplica Bearer e repete a operação uma vez após 401 e renovação bem-sucedida. Sair interrompe requisições, remove tokens e cache e solicita revogação da renovação no servidor. A saída local não invalida antecipadamente o token de acesso no Django.

## Cadastro

A rota /cadastro usa a pesquisa paginada de municípios ativos. Mudar a busca limpa a seleção. O cadastro envia nome, email, senha e prefeitura_id e retorna ao login após 201. A API define a política de senha e a validade do vínculo municipal.

## Chamados do cidadão

A página /cidadao utiliza o resumo paginado do servidor. As consultas são separadas por conta, município e página. Os cartões mostram categoria, protocolo, visibilidade, situação e data de criação. A API decide quais chamados estão visíveis.

## Google opcional

Cadastre a origem da SPA no cliente Web do Google e configure o mesmo ID público em VITE_GOOGLE_CLIENT_ID e na lista GOOGLE_CLIENT_IDS do Django. Reinicie o Vite. Sem ID, o SDK não é carregado. O [botão do Google Identity Services](https://developers.google.com/identity/gsi/web/guides/display-button) retorna a credencial em memória. O backend valida a identidade e pode solicitar prefeitura_id antes de emitir a sessão do cidadão.

## Perfil

Em /cidadao/perfil, a API permite atualizar nome e prefeitura_id. A resposta confirmada substitui a conta em memória. A troca de prefeitura limpa o cache de consultas e retorna à lista municipal.

## Busca municipal

O protocolo utiliza o detalhe autorizado, sem enviar o número na URL de navegação da lista. O histórico mantém a seleção para a mesma conta e residência. Os filtros de categoria, situação e datas são enviados ao servidor e a paginação usa page. O backend não oferece pesquisa por rua ou bairro.

## Detalhe

O caminho /cidadao/chamados/:id carrega o chamado e a página de etapas visível para a sessão. A tela oculta os dados durante a revalidação e em caso de erro. A consulta de detalhe é descartada ao perder seu último observador.

## Anexos

O seletor aceita até cinco JPEG ou PNG por origem com limite padrão de 5 MiB por arquivo. Django valida o conteúdo, animação e limite de 12 milhões de pixels. Envie após obter o ID do chamado ou etapa. Não repita envios com resultado incerto. A galeria baixa JPEG com autenticação e revoga URLs temporárias. Só identifica fotos cujos IDs foram recebidos e continuam em memória.

## Localização

O endereço ou trecho é obrigatório. Bairro, referência, CEP e posição são opcionais. O CEP aceita hífen na interface e segue sem pontuação para o Django. O dispositivo fornece a posição só quando solicitada. Não há geocodificação automática.

## Registro

Em /cidadao/registrar, informe a categoria, o título, a descrição e a visibilidade. A escolha entre público e privado é explícita. Preencha o endereço e envie. O servidor escolhe a secretaria. As fotos são anexadas somente depois da criação. O protocolo permanece na confirmação em caso de falha das fotos.

## Mapa

A rota /cidadao/mapa consulta até 100 pontos autorizados por página. O botão Carregar mapa ativa o Leaflet e solicita imagens da região ao OpenStreetMap. A lista permanece utilizável sem esse serviço. Respeite a [política de uso](https://operations.osmfoundation.org/policies/tiles/) e a [atribuição e licença ODbL](https://www.openstreetmap.org/copyright). Não faça download em massa nem armazene mapas para uso offline.

### Referências visuais

D01, D02, M01 e M13 orientam a apresentação do acesso e do painel do cidadão. O cartão Mapa da cidade contém uma ilustração local. Abra o mapa para consultar os pontos autorizados. O formulário de entrada exibe o acesso Google quando há configuração do cliente.

## Meus chamados

Em `/cidadao/meus`, `aba=criei` usa `meus=true` e `aba=acompanho` usa `acompanhados=true`. As duas consultas independentes permitem que o mesmo chamado público apareça nas duas listas. A ação no detalhe usa PUT ou DELETE sem corpo e atualiza o vínculo após confirmação.

## Comentários

A aba de comentários aparece em chamados públicos. A consulta é paginada em ordem cronológica com 20 registros por página. O POST envia somente `texto`. Uma publicação confirmada volta à página final calculada a partir da contagem e atualiza a lista. Não há repetição automática em caso de falha.

## Central de notificações

`/cidadao/notificacoes` e o sino compartilham a consulta por conta e município. A leitura é explícita, com PATCH de `lida: true`. A API fornece a mensagem, o protocolo e a data. A aplicação percorre a caixa em blocos de 100, remove IDs repetidos e filtra as não lidas localmente.
