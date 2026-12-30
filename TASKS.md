# Índice do RUA Web

[Plano oficial](docs/RUA_web_Plano_de_Tarefas.pdf) · [Desktop](docs/RUA_Prototipo_Visual_v3.pdf) · [Mobile](docs/RUA_Mobile_v3.pdf)

Os números de dependências referem-se a tarefas FRONT. Intervalos incluem os extremos. Consulte a ficha na página indicada para as referências D e M. Estados possíveis são Planejada, Especificada, Em execução, Em revisão, Integrada e Bloqueada.

| Tarefa   | Entrega                             | Página | Depende de            | Estado     | PR                                                |
| -------- | ----------------------------------- | ------ | --------------------- | ---------- | ------------------------------------------------- |
| FRONT-01 | Base do projeto e fluxo SDD         | 5      | nenhuma tarefa        | Integrada  | [#1](https://github.com/rua-app/rua-web/pull/1)   |
| FRONT-02 | Contrato OpenAPI e cliente HTTP     | 5      | 01                    | Integrada  | [#2](https://github.com/rua-app/rua-web/pull/2)   |
| FRONT-03 | Fundamentos visuais e temas         | 6      | 01                    | Integrada  | [#3](https://github.com/rua-app/rua-web/pull/3)   |
| FRONT-04 | Componentes acessíveis              | 6      | 03                    | Integrada  | [#4](https://github.com/rua-app/rua-web/pull/4)   |
| FRONT-05 | Layouts e navegação responsiva      | 7      | 04                    | Integrada  | [#5](https://github.com/rua-app/rua-web/pull/5)   |
| FRONT-06 | Login, sessão e saída               | 7      | 02, 05                | Integrada  | [#6](https://github.com/rua-app/rua-web/pull/6)   |
| FRONT-07 | Cadastro do cidadão                 | 8      | 06                    | Integrada  | [#7](https://github.com/rua-app/rua-web/pull/7)   |
| FRONT-08 | Início do cidadão                   | 8      | 06                    | Integrada  | [#8](https://github.com/rua-app/rua-web/pull/8)   |
| FRONT-09 | Acesso com Google                   | 9      | 06, 07                | Integrada  | [#9](https://github.com/rua-app/rua-web/pull/9)   |
| FRONT-10 | Perfil e mudança de residência      | 9      | 06, 07, 08            | Integrada  | [#10](https://github.com/rua-app/rua-web/pull/10) |
| FRONT-11 | Busca e filtros da cidade           | 10     | 08                    | Integrada  | [#11](https://github.com/rua-app/rua-web/pull/11) |
| FRONT-12 | Detalhe e andamento do chamado      | 10     | 08                    | Integrada  | [#12](https://github.com/rua-app/rua-web/pull/12) |
| FRONT-13 | Anexos e visualização de imagens    | 11     | 02, 12                | Em revisão | —                                                 |
| FRONT-14 | Endereço e localização opcional     | 11     | 04, 06                | Planejada  | —                                                 |
| FRONT-15 | Registro de chamado                 | 12     | 08, 13, 14            | Planejada  | —                                                 |
| FRONT-16 | Mapa dos chamados                   | 12     | 11, 12, 14            | Planejada  | —                                                 |
| FRONT-17 | Meus chamados e acompanhamento      | 13     | 12, 15                | Planejada  | —                                                 |
| FRONT-18 | Comentários                         | 13     | 12, 13                | Planejada  | —                                                 |
| FRONT-19 | Central de notificações             | 14     | 12, 17                | Planejada  | —                                                 |
| FRONT-20 | Integração da jornada do cidadão    | 14     | 09, 10, 11, 15–19     | Planejada  | —                                                 |
| FRONT-21 | Fila da secretaria                  | 15     | 06, 11                | Planejada  | —                                                 |
| FRONT-22 | Detalhe do atendimento              | 15     | 12, 21                | Planejada  | —                                                 |
| FRONT-23 | Atualização e publicação de etapa   | 16     | 13, 22                | Planejada  | —                                                 |
| FRONT-24 | Quadro de atendimentos selecionados | 16     | 21, 22                | Planejada  | —                                                 |
| FRONT-25 | Fila municipal e pendências antigas | 17     | 11, 21                | Planejada  | —                                                 |
| FRONT-26 | Indicadores municipais              | 17     | 06, 25                | Planejada  | —                                                 |
| FRONT-27 | Gestão de secretarias               | 18     | 06, 25                | Planejada  | —                                                 |
| FRONT-28 | Categorias e cobertura municipal    | 18     | 15, 27                | Planejada  | —                                                 |
| FRONT-29 | Visão geral da plataforma           | 19     | 06, 26                | Planejada  | —                                                 |
| FRONT-30 | Gestão de prefeituras               | 19     | 06, 29                | Planejada  | —                                                 |
| FRONT-31 | Catálogo geral de categorias        | 20     | 28, 30                | Planejada  | —                                                 |
| FRONT-32 | Usuários e acessos institucionais   | 20     | 06, 27, 30            | Planejada  | —                                                 |
| FRONT-33 | Consulta de auditoria               | 21     | 06, 29                | Planejada  | —                                                 |
| FRONT-34 | PWA e indisponibilidade de rede     | 21     | 05, 06, 20            | Planejada  | —                                                 |
| FRONT-35 | Revisão de acessibilidade e temas   | 22     | 20, 23–33             | Planejada  | —                                                 |
| FRONT-36 | Privacidade e isolamento municipal  | 22     | 20, 23, 25–34         | Planejada  | —                                                 |
| FRONT-37 | Desempenho em campo                 | 23     | 16, 20, 24–26, 29, 34 | Planejada  | —                                                 |
| FRONT-38 | Regressão integrada por perfil      | 23     | 35–37                 | Planejada  | —                                                 |
| FRONT-39 | Ambiente local e entrega da SPA     | 24     | 34, 38                | Planejada  | —                                                 |
| FRONT-40 | Homologação e primeira versão       | 24     | 39                    | Planejada  | —                                                 |
