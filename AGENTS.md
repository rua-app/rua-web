# Desenvolvimento contínuo do RUA Web

Trabalhe em português brasileiro. Antes de iniciar, confira status, remotos, histórico, branches e PRs. Preserve alterações locais. Atualize as referências e a main por avanço rápido.

Use apenas o tema claro e siga os protótipos claros para desktop e celular, inclusive nas tarefas que mencionam tema escuro.

## Fluxo SDD

1. Reconcilie TASKS.md e PROGRESSO.md com a main e os PRs. Escolha a primeira tarefa em ordem numérica sem implementação ou PR equivalente, com todas as dependências integradas e contratos disponíveis.
2. Consulte apenas as páginas pertinentes de docs/RUA_web_Plano_de_Tarefas.pdf, fonte oficial, e dos protótipos indicados no índice. Não altere o PDF, crie fichas individuais ou duplique as especificações.
3. Valide operações e permissões na main do rua-monolito, usando docs/openapi.json, docs/integracao/guia-frontend.md e a implementação. O backend prevalece. Registre revisão, divergências e lacunas em PROGRESSO.md. Não altere o backend nem invente regras ou dados de produção.
4. Defina em memória escopo, atores, estados, critérios, cenários de teste e plano. Se faltar uma decisão de negócio ou operação essencial, registre o bloqueio e siga para outra tarefa elegível.
5. Crie uma branch por tarefa diretamente da main atualizada. Implemente só o escopo da ficha. Siga as decisões do README, TypeScript estrito, componentes coesos, abordagem mobile-first e WCAG 2.2 AA. Cubra estados de rede, sessão, permissão, carregamento, erro, vazio e sucesso quando aplicáveis.
6. Execute pnpm check, pnpm test:coverage e validações específicas, inclusive visuais. Corrija falhas e registre resultados reais, limites e pendências no histórico. Atualize o índice e a documentação técnica pertinente.
7. Revise status, diff e arquivos preparados. Execute git diff --check e git diff --cached --check. Faça um commit principal em Conventional Commits em português, push e um PR direto para main com título [RUA FRONT-XX] seguido da entrega.
8. Inclua objetivo, descrição, alterações, regras, banco, endpoints consumidos, testes, critérios, dependências, documentação e pendências no PR. Inclua evidências disponíveis. Use “Não se aplica a esta implementação.” para seções sem conteúdo.
9. Confirme publicação e árvore limpa. PR aberto fica em revisão. Só marque integrada após verificar o merge. Reconcilie o número do PR na próxima atualização. Não faça merge, exclusão de branches, push forçado ou publicação em produção sem autorização.
10. Volte à main atualizada e prossiga automaticamente até FRONT-40 enquanto houver tarefa elegível. Não empilhe branches ou PRs. Se todas dependerem de merge ou decisão externa, informe como retomar sem consultar repetidamente.
