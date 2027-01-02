# Histórico de entregas

## FRONT-01 — Base do projeto e fluxo SDD

Em revisão em 30/12/2026, branch `front-01-base-projeto` a partir de b263cc9. Sem dependências. O aceite exige instalação reproduzível, verificações automatizadas e navegação do início para uma URL desconhecida com retorno funcional, sem depender da API.

O repositório continha README e licença. Os protótipos e o plano estavam em docs, com referência visual em PNG. Não havia INICIO.md versionado. A orientação de documentação centralizada substitui as fichas separadas mencionadas nas páginas 3 a 5. As decisões arquiteturais ficam no README.

Backend consultado em 8012e8a, guia de integração e OpenAPI. Nenhuma operação necessária nesta etapa. FRONT-02 e FRONT-03 aguardam a integração da base.

Entregues SPA com React, TypeScript estrito, Vite, React Router em Data Mode, Tailwind e Inter, automação de testes e CI, índice com 40 tarefas e instruções de desenvolvimento contínuo.

- Instalação limpa com Node 24.20.0 e pnpm 10.34.10 usando `pnpm install --frozen-lockfile` aprovada. Vitest e cobertura foram alinhados à versão 5 para atender ao jest-dom.
- Na primeira execução os testes não renderizaram as páginas filhas. Unificar as importações do roteador corrigiu a falha. Na cópia limpa, `pnpm check` aprovou tipos, lint, formatação, ambos os testes e build.
- `pnpm test:coverage` passou com 7 de 10 linhas e 4 de 4 funções cobertas. A inicialização em principal.tsx foi verificada no navegador e ficou fora da cobertura unitária.
- Edge com build local em 360 × 740 e 1366 × 768 confirmou [início](docs/evidencias/inicio.png), [404](docs/evidencias/404.png) e retorno com Tab e Enter, sem rolagem horizontal, erros de página ou chamadas fetch/XHR.
- Pendente de revisão e merge pelo proprietário. Após confirmar a integração na main, reavaliar FRONT-02 e FRONT-03.

## FRONT-02 — Contrato OpenAPI e cliente HTTP

Em revisão. Dependências integradas na main (FRONT-01, PR #1). Cliente tipado com openapi-fetch, TanStack Query, proxy de desenvolvimento e verificação dos tipos na CI.

pnpm check e pnpm test:coverage passaram com 7 testes e 79,31% das linhas. MSW validou paginação, saúde, erros de campo, HTML e cancelamento. A geração repetida manteve o hash e api:verificar rejeitou uma alteração controlada antes da regeneração. Contrato de rua-monolito 8012e8a. O esquema não contém gestão de usuários nem auditoria. A versão do TypeScript passou para 5.9.3 para atender ao requisito do openapi-typescript 7.13.0, mantendo strict.

## FRONT-03 — Fundamentos visuais e temas

Em revisão. Dependências integradas na main (FRONT-01). Variáveis semânticas, escala de tipografia Inter, espaçamento, foco e seletor de tema persistente.

pnpm api:verificar, check e test:coverage passaram com 8 testes e 88% das linhas. Edge em 360 e 1366 px confirmou seleção após recarga, preferência do sistema e redução de movimento. Contraste mínimo medido nos textos e foco da 404 de 5,16:1 no claro e 8,40:1 no escuro. Referências D34 e rua-ideia.png. Sem contrato de API. Se o armazenamento for bloqueado, a escolha vale na página atual.

## FRONT-04 — Componentes acessíveis

Em revisão. Dependências integradas na main (FRONT-03). Botao, Campo, Dialogo e Estado em React, com composição inspirada no shadcn/ui, diálogo Radix e ícones Lucide.

api:verificar, check e test:coverage aprovados com 12 testes e 90,32% das linhas. Testing Library cobriu tabulação, descrição do erro, Escape, foco e clique duplo. O axe no Edge não apontou violações no diálogo de demonstração. Foco visível de 3 px e retorno ao acionador confirmados. O jsdom não implementa canvas para a análise de contraste do axe. O teste complementar no Edge usou uma montagem temporária sem rota de produção.

## FRONT-05 — Layouts e navegação responsiva

Em revisão. Dependências integradas na main (FRONT-04). Estrutura de acesso e estrutura interna para Cidadão e Gestão, navegação adaptável com NavLink, link de salto e rotas sob demanda.

api:verificar, check e test:coverage aprovados com 14 testes e 91,04% das linhas. Teclado, retorno pelo histórico e área útil verificados em cenários de teste. Edge em 360, 768 e 1440 px com zoom CSS de 100% e 200%. Os destinos das capturas são cenários de teste. A FRONT-06 vincula a navegação à sessão. Nenhuma permissão inferida dos protótipos.

## FRONT-06 — Login, sessão e saída

Em revisão. Dependências integradas na main (FRONT-02 e FRONT-05). Login por credenciais, restauração por aba, área conforme perfil, rotação serializada do par JWT e descarte de consultas e requisições privadas.

api:verificar, check e test:coverage passaram com 18 testes e 82,08% das linhas. MSW cobriu credenciais inválidas, renovação concorrente, revogação, expiração e troca de conta. Edge com respostas simuladas confirmou acesso direto restrito, retorno ao login, recarga e os quatro perfis. Backend 8012e8a. Autenticação Bearer sem cookie de sessão ou desafio CSRF nessas operações. A imagem de acesso foi extraída do protótipo D2. Sem validação de credenciais contra servidor real nesta etapa.

## FRONT-07 — Cadastro do cidadão

Em revisão. Dependências integradas na main (FRONT-06). Formulário com React Hook Form e Zod, pesquisa paginada de municípios e retorno ao login após criação.

api:verificar, check e test:coverage aprovados com 22 testes e 81,69% das linhas. Simulações de e-mail recusado, município inválido, falha de rede e duplo envio. Edge com Django 8012e8a e PostgreSQL 18 isolados confirmou consulta municipal 200, cadastro 201, login 200, perfil 200 antes e após recarga e saída 204. Teste integrado em cópia temporária do backend, sem alteração no repositório ou no banco do proprietário. Confirma também o fluxo real da FRONT-06.

## FRONT-08 — Início do cidadão

Em revisão. Dependências integradas na main (FRONT-06). Lista paginada em /cidadao com município, cartões e estados de carregamento, erro recuperável e vazio. M1 prioriza a lista no celular, D1 orienta a saudação no desktop.

api:verificar, check e test:coverage aprovados com 25 testes e 80,25% das linhas. Cartões com e sem imagem, nova tentativa e mudança de residência em testes. Edge com Django confirmou cidades vazias e depois isolou três chamados em duas cidades com três contas, incluindo um privado visível apenas à autora. O Resumo de 8012e8a não expõe imagem, endereço ou contagem de comentários. Fotos foram verificadas no componente isolado. Ação de registro aguarda FRONT-15.

## FRONT-09 — Acesso com Google

Em revisão. Dependências integradas na main (FRONT-06 e FRONT-07). Botão oficial opcional, envio do token de identidade, escolha de residência inicial e abertura da sessão RUA.

api:verificar e check aprovados. Cobertura aprovada na repetição após bloqueio temporário de arquivo EBUSY, 30 testes e 80,52% das linhas. Retorno válido, repetido, expirado, recusado e cancelamento simulados. Edge sem configuração não carregou o SDK e Django recusou token inválido com 401. Backend 8012e8a usa POST com token_identidade, sem redirecionamento. Falta cliente Google configurado para homologar uma identidade real. Não há credencial em URL ou logs da aplicação.

## FRONT-10 — Perfil e mudança de residência

Em revisão. Dependências integradas na main (FRONT-06, FRONT-07 e FRONT-08). Perfil do cidadão com nome e residência editáveis, e-mail somente leitura e limpeza de consultas após confirmação da troca.

api:verificar, check e test:coverage passaram com 31 testes e 73,90% das linhas. MSW verificou recusa e limpeza após sucesso. Edge com Django 8012e8a confirmou a nova lista após Voltar e 404 ao consultar o antigo chamado privado da própria autora. Residência de teste restaurada. Acesso direto testado na API. Telas de detalhe e mapa ainda dependem de FRONT-12 e FRONT-16.

## FRONT-11 — Busca por protocolo e filtros municipais

Em revisão. Dependências integradas na main (FRONT-08). Busca direta por protocolo, filtros de período, situação e categoria, paginação e retorno pelo histórico.

api:verificar, check e test:coverage aprovados com 38 testes e 66,58% das linhas. Parâmetros inválidos e respostas fora de ordem cobertos. Edge e Django confirmaram busca vazia, limpeza, protocolo e Voltar mantendo o resultado. Divergência em 8012e8a. Não há pesquisa por rua ou bairro, múltiplos status nem ordenação configurável. A API ordena por criação e ID decrescentes. Pesquisa textual depende de suporte do backend.

## FRONT-12 — Detalhe e andamento do chamado

Em revisão. Dependências integradas na main (FRONT-08). Cartões navegáveis e detalhe por protocolo com localização autorizada, descrição, situação e etapas paginadas na ordem do Django.

api:verificar, check e test:coverage aprovados com 40 testes e 67,74% das linhas. Testes de link direto, histórico vazio e múltiplo, perda de acesso e ocultação dos dados. Edge e Django confirmaram duas etapas, retorno à lista e acesso negado ao protocolo privado de outra conta. Backend 8012e8a ordena etapas por criação e ID crescentes. A tela não fabrica eventos nem presume IDs de imagens.

## FRONT-13 — Anexos e visualização de imagens

Em revisão. Dependências integradas na main (FRONT-02 e FRONT-12). Seleção, prévia e remoção de fotos, envio multipart por origem e galeria autenticada no detalhe. Tipos binários gerados como Blob.

api:verificar, check e test:coverage aprovados com 44 testes e 69,47% das linhas. Tipo, tamanho, remoção, revogação da URL, falha parcial e negação de acesso testados. Montagem temporária no Edge com Django confirmou upload 201 e download 200 private, no-store após direcionar o proxy à instância isolada. O backend 8012e8a não lista imagens por origem. A galeria só dispõe dos IDs retornados no envio e ainda disponíveis no cache da sessão. A enumeração após recarga depende do backend. A tela de registro integrará o seletor na FRONT-15.

## FRONT-14 — Endereço e localização opcional

Em revisão. Dependências integradas na main (FRONT-04 e FRONT-06). Campos de endereço, bairro, CEP e referência. Solicitação opcional de GPS por ação explícita com cancelamento e remoção.

api:verificar, check e test:coverage aprovados com 48 testes e 69,98% das linhas. Testes de permissão negada, dispositivo indisponível, correção do CEP, endereço sem GPS e alteração manual durante espera. Edge com posição simulada validou seleção e remoção em montagem temporária após nova tentativa por timeout. O serializer de 8012e8a exige oito dígitos no CEP preenchido e coordenadas em conjunto, com seis casas decimais. O esquema não descreve todas essas restrições. Integração ao formulário na FRONT-15.

## FRONT-15 — Registro de chamado

Em revisão. Dependências integradas na main (FRONT-08, FRONT-13 e FRONT-14). Abertura em duas etapas no celular e em formulário único no desktop, com visibilidade explícita, endereço, fotos e confirmação do protocolo.

api:verificar, check e test:coverage aprovados com 51 testes e 71,82% das linhas. Falta de cobertura e interrupção simuladas. Edge com Django 8012e8a preservou os campos ao voltar e redimensionar. Duplo clique produziu uma criação sem GPS, protocolo 4, e foto visível no detalhe. A API não possui chave de idempotência. Se a criação ficar sem confirmação, o formulário bloqueia nova tentativa e orienta conferir a lista.

## FRONT-16 — Mapa dos chamados

Em revisão. Dependências integradas na main (FRONT-11, FRONT-12 e FRONT-14). Leaflet e React Leaflet sob demanda, marcadores, ficha, lista paginada e alternativa em caso de falha. O Vitest usa dois processos simultâneos para limitar o consumo de memória.

api:verificar, check e test:coverage aprovados com 53 testes e 70,92% das linhas. Coordenadas ausentes, troca de município e provedor indisponível cobertos. Edge com API simulada carregou nove blocos do mapa e Enter abriu a ficha do protocolo 1042. O Django 8012e8a fornece ID, situação, categoria e coordenadas no mapa. A validação visual usou dados simulados, sem teste integrado com o Django nesta etapa. Reavaliar o provedor antes de publicação em produção.

## FRONT-03 — Tema claro e alinhamento aos protótipos

Integrada no [PR #17](https://github.com/rua-app/rua-web/pull/17) em 49b2718. Dependências integradas na main (FRONT-01 a FRONT-16). Complemento solicitado pelo responsável após a FRONT-16 (PR #16 integrado em 9379106). Tema exclusivamente claro em todos os perfis, acesso com imagem da cidade e controle de senha, cabeçalho, navegação responsiva e lista de cartões conforme D01, D02, M01 e M13.

api:verificar, check e test:coverage passaram com 53 testes e 70,07% de linhas. Novo build e Edge com API simulada após o ajuste do recorte. Sistema escuro, preferência antiga, recarga, filtro e protocolo verificados. Na página inicial em 360, 390, 768, 1024 e 1440 px e no acesso em 390 px, sem estouro horizontal ou violações detectadas pelo axe nas regras WCAG 2 A/AA e 2.1 AA. A decisão expressa por tema claro substitui a alternância da p. 6 e a referência D34. Django 8012e8a não inclui imagens, endereço ou contagem de comentários no resumo. O cartão usa ícone quando não há imagem. O desenho de mapa é ilustrativo. A busca continua por protocolo.

## FRONT-17 — Meus chamados e acompanhamento

Integrada no [PR #18](https://github.com/rua-app/rua-web/pull/18). Dependências integradas na main (FRONT-12 e FRONT-15). Abas Criei e Acompanho com totais, paginação e retorno ao ponto da lista, conforme D8 e M10. Ação no detalhe de chamado público. A mudança só é apresentada após confirmação do servidor.

api:verificar, check e test:coverage passaram (56 testes, 71,38% das linhas). Edge com API simulada em celular e desktop validou ativação, recarga, falha seguida de nova tentativa, retorno à lista e preservação da autoria. No Django 8012e8a, o detalhe não expõe o vínculo. A consulta percorre a lista de acompanhados em lotes de até 100 até localizar o ID ou terminar, com custo proporcional à quantidade de páginas.

## FRONT-18 — Comentários públicos no detalhe

Integrada no [PR #19](https://github.com/rua-app/rua-web/pull/19). Dependências integradas na main (FRONT-12 e FRONT-13). Abas de andamento e participação conforme D7 e M12. Consulta paginada em ordem do servidor. Cidadãos podem publicar texto e o formulário é removido se perderem acesso.

api:verificar, check e test:coverage aprovados. 59 testes, cobertura de 72,65% de linhas. Testes de permissão, paginação, texto longo e vazio. No Edge com API simulada, detectamos dois POST no clique duplo e contraste de 4,48 no selo. Após bloquear o envio de forma síncrona e ajustar as cores, duas execuções confirmaram um POST e um comentário por clique duplo, sem violações apontadas pelo axe no detalhe testado. Django 8012e8a só expõe ID, texto e data de comentário. Não há identificação do autor ou endpoint de imagem para comentários. Não há opção de arquivo para recusar.

## FRONT-19 — Central de notificações

Em revisão. Dependências integradas na main (FRONT-12 e FRONT-17). Sino com contador, seleção de todas ou não lidas, ação de leitura e retorno do detalhe ao filtro. Referências D10 e M11.

api:verificar, check e test:coverage aprovados. 61 testes, cobertura de 73,53% das linhas. Cenários de página adicional, troca de conta, caixa vazia, erro e confirmação. No Edge simulado, a leitura atualizou o sino, um chamado com 404 permitiu voltar à seleção e o axe não reportou violações em 320 px. O Django 8012e8a não fornece filtro de leitura, total separado ou título e imagem do chamado na notificação. A contagem exata percorre todas as páginas com custo proporcional ao volume. Sem push.
