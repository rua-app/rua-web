// Gerado por pnpm api:gerar. Não editar manualmente.
export interface paths {
    "/saude/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Público • Disponibilidade do processo */
        get: operations["get__saude"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/autenticacao/entrar/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Público • Iniciar sessão local */
        post: operations["post_autenticacao_entrar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/autenticacao/google/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Público • Enviar token Google de cidadão com prefeitura_id no primeiro acesso */
        post: operations["post_autenticacao_google"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/autenticacao/renovar/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Público • Consumir renovação uma vez e substituir os dois JWT */
        post: operations["post_autenticacao_renovar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/autenticacao/sair/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Público • Revogar a renovação enviada, acesso válido até expirar */
        post: operations["post_autenticacao_sair"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/municipios/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Público • Pesquisar municípios ativos */
        get: operations["get_municipios"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/cidadaos/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Público • Cadastrar cidadão, depois entrar */
        post: operations["post_cidadaos"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/contas/eu/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Todos • Consultar conta atual */
        get: operations["get_contas_eu"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Cidadão • Alterar nome ou residência com efeito imediato */
        patch: operations["patch_contas_eu"];
        trace?: never;
    };
    "/api/v1/prefeituras/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Administrador • Listar prefeituras */
        get: operations["get_prefeituras"];
        put?: never;
        /** Administrador • Criar prefeitura */
        post: operations["post_prefeituras"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/prefeituras/{pk}/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Administrador • Consultar prefeitura */
        get: operations["get_prefeituras_pk"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Administrador • Editar ou desativar prefeitura */
        patch: operations["patch_prefeituras_pk"];
        trace?: never;
    };
    "/api/v1/secretarias/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Administrador ou prefeitura • Listar secretarias no escopo */
        get: operations["get_secretarias"];
        put?: never;
        /** Administrador ou prefeitura • Criar secretaria, administrador deve informar prefeitura_id */
        post: operations["post_secretarias"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/secretarias/{pk}/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Administrador ou prefeitura • Consultar secretaria */
        get: operations["get_secretarias_pk"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Administrador ou prefeitura • Editar secretaria e conferir lacunas */
        patch: operations["patch_secretarias_pk"];
        trace?: never;
    };
    "/api/v1/categorias/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Cidadão • Listar categorias disponíveis na residência */
        get: operations["get_categorias"];
        put?: never;
        /** Administrador • Criar categoria global */
        post: operations["post_categorias"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/categorias/{pk}/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Administrador • Alterar categoria global */
        patch: operations["patch_categorias_pk"];
        trace?: never;
    };
    "/api/v1/prefeituras/{cidade}/categorias/{categoria}/responsavel/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Administrador ou prefeitura • Consultar cobertura */
        get: operations["get_prefeituras_cidade_categorias_categoria_responsavel"];
        /** Administrador ou prefeitura • Substituir responsável local */
        put: operations["put_prefeituras_cidade_categorias_categoria_responsavel"];
        post?: never;
        /** Administrador ou prefeitura • Remover cobertura */
        delete: operations["delete_prefeituras_cidade_categorias_categoria_responsavel"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/chamados/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Todos • Listar chamados visíveis */
        get: operations["get_chamados"];
        put?: never;
        /** Cidadão • Abrir chamado na cidade de residência, coordenadas opcionais em par */
        post: operations["post_chamados"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/chamados/mapa/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Todos • Listar pontos com GPS, enviar os quatro limites inclusivos ou nenhum */
        get: operations["get_chamados_mapa"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/chamados/{pk}/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Todos • Consultar chamado visível */
        get: operations["get_chamados_pk"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/chamados/{pk}/etapas/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Todos • Listar histórico visível */
        get: operations["get_chamados_pk_etapas"];
        put?: never;
        /** Prefeitura ou secretaria responsável • Publicar etapa */
        post: operations["post_chamados_pk_etapas"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/etapas/{pk}/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Todos • Consultar etapa visível */
        get: operations["get_etapas_pk"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/chamados/{pk}/status/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Prefeitura ou secretaria responsável • Avançar EM_ANALISE → ABERTO → FECHADO */
        patch: operations["patch_chamados_pk_status"];
        trace?: never;
    };
    "/api/v1/chamados/{pk}/comentarios/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Todos • Listar comentários de chamado público visível */
        get: operations["get_chamados_pk_comentarios"];
        put?: never;
        /** Cidadão • Comentar chamado público visível */
        post: operations["post_chamados_pk_comentarios"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/chamados/{pk}/acompanhamento/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Cidadão • Seguir chamado público visível */
        put: operations["put_chamados_pk_acompanhamento"];
        post?: never;
        /** Cidadão • Deixar de seguir chamado público visível */
        delete: operations["delete_chamados_pk_acompanhamento"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/chamados/{pk}/imagens/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Autor • Anexar foto de abertura */
        post: operations["post_chamados_pk_imagens"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/etapas/{pk}/imagens/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Prefeitura ou secretaria responsável • Anexar foto à etapa */
        post: operations["post_etapas_pk_imagens"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/imagens/{pk}/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Todos • Baixar JPEG de origem visível sem cache */
        get: operations["get_imagens_pk"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/notificacoes/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Cidadão • Consultar caixa individual */
        get: operations["get_notificacoes"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/notificacoes/{pk}/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Cidadão • Consultar aviso próprio */
        get: operations["get_notificacoes_pk"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Cidadão • Marcar aviso próprio como lido */
        patch: operations["patch_notificacoes_pk"];
        trace?: never;
    };
    "/api/v1/indicadores/municipio/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Prefeitura • Consolidar dados municipais */
        get: operations["get_indicadores_municipio"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/indicadores/plataforma/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Administrador • Consultar totais gerais e por cidade */
        get: operations["get_indicadores_plataforma"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/indicadores/municipios/{pk}/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Administrador • Consolidar município selecionado */
        get: operations["get_indicadores_municipios_pk"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        Saude: {
            estado: string;
        };
        /**
         * @example {
         *       "email": "teste@example.org",
         *       "senha": "senha-ficticia"
         *     }
         */
        Login: {
            /** Format: email */
            email: string;
            /** Format: password */
            senha: string;
        };
        Renovar: {
            renovacao: string;
        };
        Tokens: {
            acesso: string;
            renovacao: string;
        };
        Google: {
            token_identidade: string;
            /** Format: int64 */
            prefeitura_id?: number;
        };
        Municipio: {
            /** Format: int64 */
            id: number;
            municipio: string;
            uf: string;
        };
        Cadastro: {
            nome: string;
            /** Format: email */
            email: string;
            /** Format: password */
            senha: string;
            /** Format: int64 */
            prefeitura_id: number;
        };
        Edicao: {
            nome?: string;
            /** Format: int64 */
            prefeitura_id?: number;
        };
        Conta: {
            /** Format: int64 */
            id: number;
            nome: string;
            /** Format: email */
            email: string;
            /** @enum {string} */
            perfil: "administrador" | "prefeitura" | "secretaria" | "cidadao";
            prefeitura: {
                /** Format: int64 */
                id: number;
                municipio: string;
                uf: string;
            } | null;
        };
        NovaPrefeitura: {
            nome: string;
            /** Format: email */
            email: string;
            /** Format: password */
            senha: string;
            municipio: string;
            uf: string;
        };
        NovaSecretaria: {
            nome: string;
            /** Format: email */
            email: string;
            /** Format: password */
            senha: string;
            /** Format: int64 */
            prefeitura_id?: number;
        };
        EditarOrgao: {
            nome?: string;
            /** Format: email */
            email?: string;
            ativo?: boolean;
        };
        Prefeitura: {
            /** Format: int64 */
            id: number;
            nome: string;
            /** Format: email */
            email: string;
            ativo: boolean;
            municipio: string;
            uf: string;
        };
        Secretaria: {
            /** Format: int64 */
            id: number;
            nome: string;
            /** Format: email */
            email: string;
            ativo: boolean;
            /** Format: int64 */
            prefeitura_id: number;
        };
        SecretariaEditada: {
            /** Format: int64 */
            id: number;
            nome: string;
            /** Format: email */
            email: string;
            ativo: boolean;
            /** Format: int64 */
            prefeitura_id: number;
            categorias_sem_cobertura: string[];
        };
        Categoria: {
            /** Format: int64 */
            id: number;
            nome: string;
            descricao: string;
        };
        CriarCategoria: {
            nome: string;
            descricao: string;
            ativo?: boolean;
        };
        EditarCategoria: {
            nome?: string;
            descricao?: string;
            ativo?: boolean;
        };
        Catalogo: {
            /** Format: int64 */
            id: number;
            nome: string;
            descricao: string;
            ativo: boolean;
        };
        Destino: {
            /** Format: int64 */
            secretaria_id: number;
        };
        Cobertura: {
            secretaria_id: number | null;
            disponivel: boolean;
        };
        Endereco: {
            endereco: string;
            bairro?: string;
            referencia?: string;
            cep?: string;
            latitude?: number | null;
            longitude?: number | null;
        };
        Localizacao: {
            endereco: string;
            bairro: string;
            referencia: string;
            cep: string;
            latitude: string | null;
            longitude: string | null;
        };
        /**
         * @example {
         *       "titulo": "Buraco na pista",
         *       "descricao": "Perto da praça",
         *       "categoria_id": 1,
         *       "publico": true,
         *       "localizacao": {
         *         "endereco": "Rua Exemplo, 10"
         *       }
         *     }
         */
        Abertura: {
            titulo: string;
            descricao: string;
            /** Format: int64 */
            categoria_id: number;
            publico: boolean;
            localizacao: components["schemas"]["Endereco"];
        };
        /**
         * @example {
         *       "id": 42,
         *       "status": "EM_ANALISE",
         *       "secretaria_id": 3
         *     }
         */
        Protocolo: {
            /** Format: int64 */
            id: number;
            /** @enum {string} */
            status: "EM_ANALISE" | "ABERTO" | "FECHADO";
            /** Format: int64 */
            secretaria_id: number;
        };
        Resumo: {
            /** Format: int64 */
            id: number;
            /** @enum {string} */
            status: "EM_ANALISE" | "ABERTO" | "FECHADO";
            /** Format: int64 */
            secretaria_id: number;
            titulo: string;
            publico: boolean;
            /** Format: int64 */
            categoria_id: number;
            categoria: string;
            /** Format: date-time */
            criado_em: string;
        };
        Chamado: {
            /** Format: int64 */
            id: number;
            /** @enum {string} */
            status: "EM_ANALISE" | "ABERTO" | "FECHADO";
            /** Format: int64 */
            secretaria_id: number;
            titulo: string;
            publico: boolean;
            /** Format: int64 */
            categoria_id: number;
            categoria: string;
            /** Format: date-time */
            criado_em: string;
            descricao: string;
            localizacao: components["schemas"]["Localizacao"];
        };
        Ponto: {
            /** Format: int64 */
            id: number;
            latitude: number;
            longitude: number;
            categoria: string;
            /** @enum {string} */
            status: "EM_ANALISE" | "ABERTO" | "FECHADO";
        };
        Relato: {
            descricao: string;
        };
        Etapa: {
            /** Format: int64 */
            id: number;
            descricao: string;
            /** Format: date-time */
            criado_em: string;
            orgao: string;
        };
        Situacao: {
            /** @enum {string} */
            status: "EM_ANALISE" | "ABERTO" | "FECHADO";
        };
        Texto: {
            texto: string;
        };
        Comentario: {
            /** Format: int64 */
            id: number;
            texto: string;
            /** Format: date-time */
            criado_em: string;
        };
        Upload: {
            /** Format: binary */
            arquivo: string;
            legenda?: string;
        };
        Imagem: {
            /** Format: int64 */
            id: number;
            legenda: string;
        };
        Dia: {
            dia: string;
            /** Format: int64 */
            total: number;
        };
        PorCategoria: {
            nome_categoria: string;
            /** Format: int64 */
            total: number;
        };
        Bairro: {
            bairro: string;
            /** Format: int64 */
            total: number;
        };
        Indicadores: {
            /** Format: int64 */
            total: number;
            por_dia: components["schemas"]["Dia"][];
            por_categoria: components["schemas"]["PorCategoria"][];
            por_bairro: components["schemas"]["Bairro"][];
        };
        Cidade: {
            /** Format: int64 */
            id: number;
            municipio: string;
            uf: string;
            ativa: boolean;
            /** Format: int64 */
            total: number;
        };
        Aviso: {
            /** Format: int64 */
            id: number;
            /** Format: int64 */
            chamado_id: number;
            mensagem: string;
            lida: boolean;
            /** Format: date-time */
            criado_em: string;
        };
        Leitura: {
            /** @enum {boolean} */
            lida: true;
        };
        /**
         * @example {
         *       "erro": "Dados inválidos.",
         *       "campos": {
         *         "titulo": [
         *           "Este campo é obrigatório."
         *         ]
         *       }
         *     }
         */
        Erro: {
            erro: string;
            campos?: unknown;
        };
        PaginaMunicipio: {
            count: number;
            next: string | null;
            previous: string | null;
            results: components["schemas"]["Municipio"][];
        };
        PaginaPrefeitura: {
            count: number;
            next: string | null;
            previous: string | null;
            results: components["schemas"]["Prefeitura"][];
        };
        PaginaSecretaria: {
            count: number;
            next: string | null;
            previous: string | null;
            results: components["schemas"]["Secretaria"][];
        };
        PaginaCategoria: {
            count: number;
            next: string | null;
            previous: string | null;
            results: components["schemas"]["Categoria"][];
        };
        PaginaResumo: {
            count: number;
            next: string | null;
            previous: string | null;
            results: components["schemas"]["Resumo"][];
        };
        PaginaPonto: {
            count: number;
            next: string | null;
            previous: string | null;
            results: components["schemas"]["Ponto"][];
        };
        PaginaEtapa: {
            count: number;
            next: string | null;
            previous: string | null;
            results: components["schemas"]["Etapa"][];
        };
        PaginaComentario: {
            count: number;
            next: string | null;
            previous: string | null;
            results: components["schemas"]["Comentario"][];
        };
        PaginaAviso: {
            count: number;
            next: string | null;
            previous: string | null;
            results: components["schemas"]["Aviso"][];
        };
        PaginaCidade: {
            count: number;
            next: string | null;
            previous: string | null;
            results: components["schemas"]["Cidade"][];
            total_prefeituras?: number;
            total_chamados?: number;
        };
    };
    responses: {
        /** @description Dados inválidos. Confira campos. */
        E400: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Erro"];
            };
        };
        /** @description Credencial ausente, inválida ou expirada. */
        E401: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Erro"];
            };
        };
        /** @description Perfil sem permissão. */
        E403: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Erro"];
            };
        };
        /** @description Registro não encontrado ou fora do escopo, ou página inválida. */
        E404: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Erro"];
            };
        };
        /** @description Transição incompatível com o status atual. Atualize o chamado. */
        E409: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Erro"];
            };
        };
        /** @description Formato não aceito. */
        E415: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Erro"];
            };
        };
        /** @description Limite de entrada excedido. */
        E429: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Erro"];
            };
        };
        /** @description Imagem indisponível. Tente novamente. */
        E503: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Erro"];
            };
        };
    };
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    get__saude: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Saude"];
                };
            };
        };
    };
    post_autenticacao_entrar: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Login"];
            };
        };
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Tokens"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            415: components["responses"]["E415"];
            429: components["responses"]["E429"];
        };
    };
    post_autenticacao_google: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Google"];
            };
        };
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Tokens"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            415: components["responses"]["E415"];
            429: components["responses"]["E429"];
        };
    };
    post_autenticacao_renovar: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Renovar"];
            };
        };
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Tokens"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            415: components["responses"]["E415"];
        };
    };
    post_autenticacao_sair: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Renovar"];
            };
        };
        responses: {
            /** @description Sem conteúdo */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            415: components["responses"]["E415"];
        };
    };
    get_municipios: {
        parameters: {
            query?: {
                page?: number;
                tamanho?: number;
                busca?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaMunicipio"];
                };
            };
            400: components["responses"]["E400"];
            404: components["responses"]["E404"];
        };
    };
    post_cidadaos: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Cadastro"];
            };
        };
        responses: {
            /** @description Criado */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Conta"];
                };
            };
            400: components["responses"]["E400"];
            415: components["responses"]["E415"];
        };
    };
    get_contas_eu: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Conta"];
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    patch_contas_eu: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Edicao"];
            };
        };
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Conta"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            415: components["responses"]["E415"];
        };
    };
    get_prefeituras: {
        parameters: {
            query?: {
                page?: number;
                tamanho?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaPrefeitura"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    post_prefeituras: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NovaPrefeitura"];
            };
        };
        responses: {
            /** @description Criado */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Prefeitura"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            415: components["responses"]["E415"];
        };
    };
    get_prefeituras_pk: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                pk: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Prefeitura"];
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    patch_prefeituras_pk: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                pk: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EditarOrgao"];
            };
        };
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Prefeitura"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            415: components["responses"]["E415"];
        };
    };
    get_secretarias: {
        parameters: {
            query?: {
                page?: number;
                tamanho?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaSecretaria"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    post_secretarias: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NovaSecretaria"];
            };
        };
        responses: {
            /** @description Criado */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Secretaria"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            415: components["responses"]["E415"];
        };
    };
    get_secretarias_pk: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                pk: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Secretaria"];
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    patch_secretarias_pk: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                pk: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EditarOrgao"];
            };
        };
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SecretariaEditada"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            415: components["responses"]["E415"];
        };
    };
    get_categorias: {
        parameters: {
            query?: {
                page?: number;
                tamanho?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaCategoria"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    post_categorias: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CriarCategoria"];
            };
        };
        responses: {
            /** @description Criado */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Catalogo"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            415: components["responses"]["E415"];
        };
    };
    patch_categorias_pk: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                pk: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EditarCategoria"];
            };
        };
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Catalogo"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            415: components["responses"]["E415"];
        };
    };
    get_prefeituras_cidade_categorias_categoria_responsavel: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                cidade: number;
                categoria: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Cobertura"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    put_prefeituras_cidade_categorias_categoria_responsavel: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                cidade: number;
                categoria: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Destino"];
            };
        };
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Destino"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            415: components["responses"]["E415"];
        };
    };
    delete_prefeituras_cidade_categorias_categoria_responsavel: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                cidade: number;
                categoria: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sem conteúdo */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    get_chamados: {
        parameters: {
            query?: {
                page?: number;
                tamanho?: number;
                inicio?: string;
                fim?: string;
                categoria?: number;
                secretaria?: number;
                status?: "EM_ANALISE" | "ABERTO" | "FECHADO";
                meus?: boolean;
                acompanhados?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaResumo"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    post_chamados: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Abertura"];
            };
        };
        responses: {
            /** @description Criado */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Protocolo"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            415: components["responses"]["E415"];
        };
    };
    get_chamados_mapa: {
        parameters: {
            query?: {
                page?: number;
                tamanho?: number;
                sul?: number;
                norte?: number;
                leste?: number;
                oeste?: number;
                categoria?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaPonto"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    get_chamados_pk: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                pk: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Chamado"];
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    get_chamados_pk_etapas: {
        parameters: {
            query?: {
                page?: number;
                tamanho?: number;
            };
            header?: never;
            path: {
                pk: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaEtapa"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    post_chamados_pk_etapas: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                pk: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Relato"];
            };
        };
        responses: {
            /** @description Criado */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Etapa"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            415: components["responses"]["E415"];
        };
    };
    get_etapas_pk: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                pk: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Etapa"];
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    patch_chamados_pk_status: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                pk: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Situacao"];
            };
        };
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Protocolo"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
            415: components["responses"]["E415"];
        };
    };
    get_chamados_pk_comentarios: {
        parameters: {
            query?: {
                page?: number;
                tamanho?: number;
            };
            header?: never;
            path: {
                pk: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaComentario"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    post_chamados_pk_comentarios: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                pk: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Texto"];
            };
        };
        responses: {
            /** @description Criado */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Comentario"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            415: components["responses"]["E415"];
        };
    };
    put_chamados_pk_acompanhamento: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                pk: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sem conteúdo */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    delete_chamados_pk_acompanhamento: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                pk: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sem conteúdo */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    post_chamados_pk_imagens: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                pk: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "multipart/form-data": components["schemas"]["Upload"];
            };
        };
        responses: {
            /** @description Criado */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Imagem"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            415: components["responses"]["E415"];
            503: components["responses"]["E503"];
        };
    };
    post_etapas_pk_imagens: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                pk: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "multipart/form-data": components["schemas"]["Upload"];
            };
        };
        responses: {
            /** @description Criado */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Imagem"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            415: components["responses"]["E415"];
            503: components["responses"]["E503"];
        };
    };
    get_imagens_pk: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                pk: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "image/jpeg": string;
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            503: components["responses"]["E503"];
        };
    };
    get_notificacoes: {
        parameters: {
            query?: {
                page?: number;
                tamanho?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaAviso"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    get_notificacoes_pk: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                pk: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Aviso"];
                };
            };
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    patch_notificacoes_pk: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                pk: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Leitura"];
            };
        };
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Aviso"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            415: components["responses"]["E415"];
        };
    };
    get_indicadores_municipio: {
        parameters: {
            query: {
                inicio: string;
                fim: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Indicadores"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
        };
    };
    get_indicadores_plataforma: {
        parameters: {
            query: {
                page?: number;
                tamanho?: number;
                inicio: string;
                fim: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaCidade"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
    get_indicadores_municipios_pk: {
        parameters: {
            query: {
                inicio: string;
                fim: string;
            };
            header?: never;
            path: {
                pk: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Indicadores"];
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
        };
    };
}
