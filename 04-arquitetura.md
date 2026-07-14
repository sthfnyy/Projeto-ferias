# Arquitetura Técnica — VITALITY

**Versão:** 1.0  
**Status:** Aprovado para o MVP

## 1. Objetivo

Definir uma arquitetura simples, profissional e adequada ao aprendizado, separando interface, regras de negócio e persistência sem adicionar complexidade desnecessária.

## 2. Visão geral

```mermaid
flowchart LR
    U[Usuário] --> F[Frontend React]
    F -->|HTTPS e JSON| A[API FastAPI]
    A --> S[Serviços]
    S --> R[Repositórios]
    R --> P[(PostgreSQL)]
```

A aplicação utilizará um monorepo com frontend, backend, documentação e infraestrutura no mesmo repositório.

## 3. Tecnologias

### Frontend

- React e TypeScript;
- Vite;
- React Router;
- Tailwind CSS;
- React Hook Form e Zod;
- Axios;
- TanStack Query;
- Recharts;
- Vitest e Testing Library;
- ESLint e Prettier.

### Backend

- Python e FastAPI;
- Pydantic;
- SQLAlchemy;
- Alembic;
- PostgreSQL;
- autenticação JWT;
- Pytest;
- Ruff.

### Infraestrutura

- Docker e Docker Compose;
- Git e GitHub;
- GitHub Actions;
- ambientes separados por variáveis de ambiente;
- HTTPS em produção.

## 4. Estrutura do repositório

```text
vitality/
├── frontend/
├── backend/
├── docs/
├── .github/
│   └── workflows/
├── docker-compose.yml
├── .env.example
├── .gitignore
├── CHANGELOG.md
└── README.md
```

## 5. Arquitetura do frontend

```text
frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   └── charts/
│   ├── features/
│   │   ├── auth/
│   │   ├── profile/
│   │   ├── measurements/
│   │   ├── progress/
│   │   ├── diets/
│   │   └── dashboard/
│   ├── pages/
│   ├── routes/
│   ├── services/
│   ├── hooks/
│   ├── types/
│   ├── utils/
│   ├── styles/
│   ├── App.tsx
│   └── main.tsx
├── tests/
├── Dockerfile
└── package.json
```

### Responsabilidades

- `components/ui`: componentes visuais genéricos;
- `components/layout`: cabeçalho, menu e estrutura das páginas;
- `features`: código de cada domínio;
- `pages`: composição das páginas;
- `routes`: navegação e proteção de rotas;
- `services`: cliente HTTP e integrações;
- `hooks`: comportamentos reutilizáveis;
- `types`: contratos TypeScript;
- `utils`: funções puras e formatação.

O estado retornado pela API será gerenciado pelo TanStack Query. Estados locais de interface permanecerão nos componentes. Não será adicionada uma biblioteca global de estado enquanto não existir uma necessidade concreta.

## 6. Arquitetura do backend

```text
backend/
├── app/
│   ├── api/
│   │   ├── dependencies/
│   │   └── routes/
│   ├── core/
│   ├── models/
│   ├── schemas/
│   ├── repositories/
│   ├── services/
│   └── main.py
├── migrations/
├── tests/
├── alembic.ini
├── Dockerfile
└── pyproject.toml
```

### Camadas

| Camada | Responsabilidade |
|---|---|
| Routes | Receber HTTP, chamar serviços e devolver respostas |
| Schemas | Validar entrada e formatar saída |
| Services | Implementar regras de negócio |
| Repositories | Consultar e alterar o banco |
| Models | Mapear tabelas e relacionamentos |
| Dependencies | Autenticação, sessão e recursos compartilhados |
| Core | Configuração, banco, segurança e tratamento de erros |

Rotas não deverão conter regras de negócio extensas. Repositórios não deverão decidir regras do produto.

## 7. Módulos da API

```text
/api/v1/auth
/api/v1/users
/api/v1/measurements
/api/v1/diets
/api/v1/diets/{diet_id}/meals
/api/v1/dashboard
/health
```

A API utilizará JSON, versionamento por URL, códigos HTTP adequados, paginação em listas e um formato padronizado de erros.

## 8. Fluxo de autenticação

```mermaid
sequenceDiagram
    participant F as Frontend
    participant A as API
    participant B as Banco
    F->>A: E-mail e senha
    A->>B: Buscar usuário
    A->>A: Verificar hash
    A-->>F: Token de acesso + cookie de renovação
    F->>A: Requisição autenticada
    A->>A: Validar token
    A-->>F: Dados do usuário
```

- senhas serão armazenadas como hash;
- o token de acesso terá duração curta;
- a renovação será armazenada em cookie `HttpOnly`;
- o backend extrairá o usuário do token;
- dados nunca serão autorizados apenas por um identificador fornecido pelo frontend;
- logout e mudança de senha invalidarão sessões conforme as regras aprovadas.

## 9. Fluxo de dados

```mermaid
flowchart TD
    C[Componente] --> H[Hook da funcionalidade]
    H --> Q[TanStack Query]
    Q --> API[Cliente HTTP]
    API --> RT[Rota FastAPI]
    RT --> SV[Serviço]
    SV --> RP[Repositório]
    RP --> DB[(PostgreSQL)]
```

## 10. Tratamento de erros

- o backend produzirá respostas com código, mensagem segura e detalhes de validação quando aplicável;
- exceções internas não serão expostas ao usuário;
- o frontend apresentará mensagens compreensíveis;
- erros recuperáveis preservarão os dados do formulário;
- falhas relevantes serão registradas sem senhas, tokens ou dados desnecessários.

## 11. Testes

- backend: testes unitários de serviços e testes de integração da API;
- frontend: componentes, formulários, rotas e estados principais;
- segurança: isolamento de dados entre dois usuários;
- integração contínua: lint, testes e build.

## 12. Decisões de simplicidade

- monólito modular no backend, sem microsserviços;
- um único banco PostgreSQL;
- sem Redux inicialmente;
- sem mensageria ou cache distribuído no MVP;
- sem recomendações automáticas;
- sem provedor externo de e-mail na primeira versão;
- desenvolvimento vertical: uma funcionalidade completa por vez.

## 13. Ambientes

- **Desenvolvimento:** execução local, recarregamento automático e banco local;
- **Teste:** configurações e banco isolados;
- **Produção:** HTTPS, segredos protegidos, logs seguros e migrations controladas.

## 14. Próximo passo

Criar a fundação do repositório conforme as histórias US-001 a US-005 e validar a integração local antes de implementar autenticação.

