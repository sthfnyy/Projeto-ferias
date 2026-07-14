# Backlog do Produto — VITALITY

**Versão:** 1.0  
**Status:** Aprovado para o MVP  
**Documentos relacionados:** `01-visao-do-produto.md` e `02-requisitos.md`

## 1. Objetivo

Este documento organiza o desenvolvimento do VITALITY em épicos e histórias de usuário priorizadas. Cada história deverá ser implementada, testada e documentada antes de ser considerada concluída.

## 2. Prioridades

- **P0 — Obrigatória:** indispensável para o funcionamento do MVP;
- **P1 — Importante:** necessária para qualidade e boa experiência;
- **P2 — Evolução:** pode ser concluída após o fluxo principal sem impedir a validação inicial.

## 3. Épicos e histórias

### Épico 1 — Fundação do projeto

#### US-001 — Preparar o repositório — P0

> Como desenvolvedora, quero uma estrutura organizada para que frontend, backend e documentação evoluam de maneira independente.

**Critérios de aceitação:**

- conter `frontend`, `backend` e `docs`;
- possuir `README.md`, `.gitignore` e `.env.example`;
- não versionar arquivos temporários, credenciais ou segredos;
- documentar as instruções iniciais de execução.

#### US-002 — Preparar o frontend — P0

> Como desenvolvedora, quero um frontend React com TypeScript para construir uma interface reutilizável.

**Critérios de aceitação:** React, TypeScript, Vite e Tailwind configurados; aplicação iniciando localmente; lint e formatação funcionando; estrutura básica criada.

#### US-003 — Preparar o backend — P0

> Como desenvolvedora, quero uma API FastAPI organizada para implementar as regras de negócio.

**Critérios de aceitação:** API iniciando localmente; endpoint de saúde e documentação automática acessíveis; configurações por ambiente; lint e formatação funcionando.

#### US-004 — Preparar o banco — P0

> Como desenvolvedora, quero PostgreSQL integrado à API para persistir os dados.

**Critérios de aceitação:** banco executando com Docker; backend conectado; SQLAlchemy e Alembic configurados; migration aplicável; credenciais fora do código.

#### US-005 — Integrar o ambiente local — P0

> Como desenvolvedora, quero executar os serviços de forma padronizada para facilitar a reprodução do projeto.

**Critérios de aceitação:** serviços iniciando conforme o README; frontend consultando a saúde da API; erros de conexão compreensíveis; execução reproduzível por outra pessoa.

### Épico 2 — Cadastro e autenticação

#### US-006 — Criar conta — P0

> Como novo usuário, quero criar uma conta para armazenar meus dados.

**Critérios de aceitação:** solicitar nome, e-mail, senha, confirmação e aceite dos termos; validar dados; impedir e-mail duplicado; armazenar apenas o hash da senha; direcionar ao login após sucesso.

#### US-007 — Realizar login — P0

> Como usuário cadastrado, quero entrar com e-mail e senha para acessar meus dados.

**Critérios de aceitação:** exigir credenciais; iniciar sessão quando válidas; apresentar erro genérico quando inválidas; limitar tentativas; direcionar ao dashboard; não registrar senha em logs.

#### US-008 — Manter sessão — P0

> Como usuário autenticado, quero permanecer conectado enquanto minha sessão for válida.

**Critérios de aceitação:** renovar a sessão com segurança; usar token de acesso curto e renovação protegida; redirecionar ao login após expiração; evitar repetição infinita de requisições.

#### US-009 — Proteger páginas e dados — P0

> Como usuário, quero que somente eu consiga acessar meus dados.

**Critérios de aceitação:** exigir autenticação nas páginas e endpoints privados; identificar usuário pelo token; impedir acesso por manipulação de identificadores; padronizar respostas não autorizadas.

#### US-010 — Encerrar sessão — P0

> Como usuário, quero sair da aplicação para encerrar meu acesso.

**Critérios de aceitação:** disponibilizar logout; invalidar renovação; remover cookie; direcionar ao login; bloquear páginas privadas após a saída.

#### US-011 — Alterar senha — P1

> Como usuário, quero alterar minha senha para manter a conta segura.

**Critérios de aceitação:** exigir e validar senha atual; validar nova senha e confirmação; impedir repetição da senha atual; invalidar sessões anteriores; confirmar a alteração.

#### US-012 — Excluir conta — P1

> Como usuário, quero excluir permanentemente minha conta e meus dados.

**Critérios de aceitação:** explicar permanência; exigir senha e confirmação explícita; remover dados relacionados; encerrar sessão; impedir acesso posterior.

### Épico 3 — Perfil do atleta

#### US-013 — Configurar perfil inicial — P0

> Como novo usuário, quero configurar meu perfil para personalizar meu acompanhamento.

**Critérios de aceitação:** solicitar data de nascimento, altura e objetivo; aceitar frequência de treino opcional; validar os campos; marcar configuração como concluída; direcionar ao dashboard.

#### US-014 — Visualizar perfil — P1

> Como usuário, quero consultar meus dados pessoais.

**Critérios de aceitação:** exibir dados e objetivo; nunca exibir senha; identificar dados ausentes; restringir acesso ao proprietário.

#### US-015 — Editar dados pessoais — P1

> Como usuário, quero atualizar meus dados para manter o perfil correto.

**Critérios de aceitação:** permitir editar nome, nascimento, altura e frequência; aplicar validações; preservar campos após erro; confirmar salvamento; registrar atualização.

#### US-016 — Alterar objetivo — P1

> Como usuário, quero atualizar meu objetivo quando minha fase mudar.

**Critérios de aceitação:** escolher entre emagrecimento, ganho de massa e manutenção; exigir confirmação; preservar histórico; atualizar dashboard; não alterar dietas automaticamente.

#### US-017 — Consultar aviso de responsabilidade — P1

> Como usuário, quero compreender os limites do VITALITY.

**Critérios de aceitação:** disponibilizar aviso no cadastro e configurações; informar que o sistema não substitui profissionais; não prometer resultados; utilizar linguagem clara.

### Épico 4 — Medições corporais

#### US-018 — Registrar medição — P0

> Como atleta, quero registrar peso e medidas para acompanhar minha evolução.

**Critérios de aceitação:** preencher data atual; exigir data e peso; recusar data futura e valores inválidos; impedir duplicidade por data; manter opcionais ausentes; confirmar e atualizar o histórico.

#### US-019 — Consultar histórico — P0

> Como atleta, quero consultar minhas medições anteriores.

**Critérios de aceitação:** ordenar da mais recente; apresentar data e peso; paginar; possuir estado vazio; permitir abrir registro; retornar apenas dados do usuário.

#### US-020 — Visualizar medição — P1

> Como atleta, quero visualizar todos os dados de uma medição.

**Critérios de aceitação:** exibir campos preenchidos e indicar ausentes; permitir editar e excluir; comparar quando possível; tratar registro inexistente; verificar propriedade.

#### US-021 — Editar medição — P1

> Como atleta, quero corrigir uma medição cadastrada incorretamente.

**Critérios de aceitação:** carregar valores atuais; aplicar validações; impedir data duplicada; confirmar alteração; recalcular indicadores; registrar atualização.

#### US-022 — Excluir medição — P1

> Como atleta, quero excluir uma medição incorreta.

**Critérios de aceitação:** exigir confirmação; verificar propriedade; remover do histórico; recalcular indicadores; confirmar exclusão.

#### US-023 — Comparar medições — P1

> Como atleta, quero comparar uma medição com a anterior.

**Critérios de aceitação:** usar registro imediatamente anterior; comparar apenas campos comuns; apresentar unidades; não classificar automaticamente variações como boas ou ruins; tratar ausência de comparação.

### Épico 5 — Histórico e evolução

#### US-024 — Visualizar evolução do peso — P0

> Como atleta, quero visualizar a evolução do peso em um gráfico para compreender mudanças ao longo do tempo.

**Critérios de aceitação:** usar somente dados reais; ordenar pontos por data; apresentar data e valor ao interagir; exibir estado vazio; adaptar-se a telas pequenas.

#### US-025 — Filtrar período — P1

> Como atleta, quero filtrar o gráfico por período para analisar fases diferentes.

**Critérios de aceitação:** disponibilizar 1, 3, 6 e 12 meses; destacar filtro ativo; atualizar dados e variação; informar quando não houver registros no período.

#### US-026 — Selecionar indicador — P1

> Como atleta, quero visualizar a evolução de outras medidas além do peso.

**Critérios de aceitação:** listar apenas indicadores com dados; atualizar título, unidade e série; preservar período; tratar lacunas sem transformá-las em zero.

#### US-027 — Consultar resumo do período — P1

> Como atleta, quero visualizar um resumo numérico do período selecionado.

**Critérios de aceitação:** exibir primeiro e último valor, variação e quantidade de registros; depender de ao menos dois registros para variação; utilizar linguagem neutra.

### Épico 6 — Dietas e refeições

#### US-028 — Criar dieta — P0

> Como atleta, quero cadastrar uma dieta para organizar meu planejamento alimentar.

**Critérios de aceitação:** iniciar como rascunho; exigir nome, objetivo e data inicial; aceitar metas e orientações opcionais; validar datas e valores; confirmar criação.

#### US-029 — Consultar dietas — P0

> Como atleta, quero consultar minha dieta ativa e dietas anteriores.

**Critérios de aceitação:** destacar dieta ativa; separar rascunhos e finalizadas; apresentar situação e datas; possuir estado vazio; restringir ao proprietário.

#### US-030 — Editar dieta — P1

> Como atleta, quero editar uma dieta em elaboração ou ativa.

**Critérios de aceitação:** carregar dados atuais; aplicar validações; impedir edição de finalizada; preservar refeições; confirmar atualização.

#### US-031 — Ativar dieta — P0

> Como atleta, quero ativar uma dieta para exibi-la como meu planejamento atual.

**Critérios de aceitação:** exigir dados mínimos e uma refeição; permitir somente uma ativa; confirmar finalização da anterior; atualizar dashboard.

#### US-032 — Finalizar dieta — P1

> Como atleta, quero finalizar uma dieta para manter seu histórico.

**Critérios de aceitação:** exigir confirmação; registrar data final; manter consulta; bloquear alterações; remover do resumo ativo.

#### US-033 — Excluir ou copiar dieta — P1

> Como atleta, quero excluir rascunhos ou copiar dietas finalizadas.

**Critérios de aceitação:** impedir exclusão da ativa; confirmar exclusão; remover refeições relacionadas; criar cópia como rascunho sem alterar a original.

#### US-034 — Gerenciar refeições — P0

> Como atleta, quero adicionar, editar, excluir e ordenar refeições dentro de uma dieta.

**Critérios de aceitação:** exigir nome e descrição; aceitar horário e nutrientes opcionais; recusar negativos; recalcular totais; confirmar exclusões; bloquear alterações em dieta finalizada.

#### US-035 — Comparar totais e metas — P1

> Como atleta, quero comparar os totais das refeições com as metas que informei.

**Critérios de aceitação:** somar apenas valores informados; exibir unidade; indicar ausência de dados; não emitir recomendação nutricional; atualizar após alterações.

### Épico 7 — Dashboard

#### US-036 — Visualizar resumo corporal — P0

> Como atleta, quero visualizar minhas medidas atuais e variações ao entrar no sistema.

**Critérios de aceitação:** apresentar peso, cintura, abdômen e quadril quando disponíveis; comparar com registro anterior; tratar dados insuficientes; oferecer atalho para nova medição.

#### US-037 — Visualizar dieta ativa — P0

> Como atleta, quero visualizar um resumo da dieta ativa no dashboard.

**Critérios de aceitação:** apresentar nome, objetivo, metas e refeições principais; oferecer acesso à dieta completa; orientar cadastro quando não houver dieta ativa.

#### US-038 — Visualizar consistência — P1

> Como atleta, quero acompanhar minha consistência de medições.

**Critérios de aceitação:** calcular semanas com registro; exibir quantidade e percentual do período; não confundir com frequência de treino; alertar após sete dias sem medição.

### Épico 8 — Qualidade e segurança

#### US-039 — Padronizar erros e carregamento — P0

> Como usuário, quero receber respostas claras durante operações e falhas.

**Critérios de aceitação:** apresentar carregamento, sucesso, erro e estado vazio; preservar formulários em erros recuperáveis; não expor detalhes internos.

#### US-040 — Garantir responsividade e acessibilidade — P0

> Como usuário, quero utilizar o sistema em diferentes dispositivos e formas de navegação.

**Critérios de aceitação:** funcionar em celular, tablet e computador; permitir teclado; possuir foco visível, rótulos, contraste e nomes acessíveis; não depender somente de cores.

#### US-041 — Testar o backend — P0

> Como desenvolvedora, quero testes automatizados para preservar autenticação e regras de negócio.

**Critérios de aceitação:** cobrir autenticação, isolamento entre usuários, medições e ciclo de dietas; executar de forma reproduzível; utilizar banco de teste isolado.

#### US-042 — Testar o frontend — P1

> Como desenvolvedora, quero testes dos fluxos principais da interface.

**Critérios de aceitação:** testar formulários, validações, estados e proteção de rotas; executar sem depender da API de produção.

#### US-043 — Revisar segurança — P0

> Como usuária, quero que meus dados estejam protegidos contra acessos indevidos.

**Critérios de aceitação:** revisar tokens, cookies, CORS, limites de login, segredos e propriedade dos dados; não registrar credenciais; documentar verificações.

### Épico 9 — Entrega

#### US-044 — Executar com Docker Compose — P0

> Como desenvolvedora, quero iniciar o ambiente completo de forma padronizada.

**Critérios de aceitação:** iniciar frontend, backend e banco; possuir verificações de saúde; preservar dados do banco; documentar comandos.

#### US-045 — Configurar integração contínua — P1

> Como desenvolvedora, quero verificar automaticamente cada alteração.

**Critérios de aceitação:** executar lint e testes de frontend e backend; indicar falhas; impedir integração quando verificações obrigatórias falharem.

#### US-046 — Preparar documentação final — P0

> Como avaliador do portfólio, quero compreender o problema, a arquitetura e a execução do projeto.

**Critérios de aceitação:** README completo; imagens das telas; tecnologias, arquitetura e instruções; decisões e limitações; documentação da API acessível.

#### US-047 — Publicar aplicação — P0

> Como avaliador, quero acessar uma versão funcional do VITALITY.

**Critérios de aceitação:** frontend e API publicados com HTTPS; banco de produção configurado; segredos protegidos; fluxo principal validado; endereços documentados.

#### US-048 — Preparar apresentação de portfólio — P1

> Como desenvolvedora, quero apresentar minhas decisões e aprendizados de forma profissional.

**Critérios de aceitação:** descrição curta do projeto; demonstração do fluxo; principais desafios e soluções; competências utilizadas; melhorias futuras.

## 4. Ordem das entregas

| Marco | Histórias | Resultado demonstrável |
|---|---|---|
| M1 — Fundação | US-001 a US-005 | Ambiente local integrado |
| M2 — Acesso | US-006 a US-010 | Cadastro, login, sessão e logout |
| M3 — Perfil | US-011 a US-017 | Conta e perfil completos |
| M4 — Medições | US-018 a US-023 | CRUD e comparação de medições |
| M5 — Evolução | US-024 a US-027 | Histórico visual e gráficos |
| M6 — Alimentação | US-028 a US-035 | Dietas, refeições e totais |
| M7 — Visão geral | US-036 a US-038 | Dashboard integrado |
| M8 — Qualidade | US-039 a US-043 | Aplicação revisada e testada |
| M9 — Entrega | US-044 a US-048 | Aplicação publicada e apresentada |

## 5. Definição de pronto

Uma história estará pronta quando:

- atender a todos os critérios de aceitação;
- respeitar requisitos e regras de negócio relacionados;
- possuir código compreensível e revisado;
- passar em lint, testes e verificações aplicáveis;
- tratar carregamento, erro e ausência de dados;
- funcionar nos tamanhos de tela aplicáveis;
- atualizar a documentação necessária;
- possuir um commit pequeno e descritivo;
- não introduzir regressões conhecidas.

## 6. Itens fora do MVP

Recuperação de senha por e-mail, PDFs, notificações, biometria, passkeys, integrações externas, área profissional, fotos, recomendações automáticas, aplicativo nativo, pagamentos e acompanhamento específico para SOP e resistência à insulina permanecem no roadmap futuro.

