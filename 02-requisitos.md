# Especificação de Requisitos — VITALITY

**Versão:** 1.0  
**Status:** Aprovado  
**Produto:** VITALITY  
**Documento relacionado:** `01-visao-do-produto.md`

## 1. Objetivo

Este documento especifica os requisitos da primeira versão funcional do VITALITY. Os requisitos foram classificados em:

- **Requisitos funcionais (RF):** descrevem o que o sistema deverá fazer;
- **Requisitos não funcionais (RNF):** descrevem características de qualidade, segurança e operação;
- **Regras de negócio (RN):** estabelecem condições que deverão ser respeitadas pela aplicação.

## 2. Requisitos funcionais

### 2.1 Cadastro, autenticação e perfil

- **RF-001 — Cadastrar usuário:** permitir que uma pessoa crie uma conta informando nome, e-mail, senha, confirmação da senha e aceite dos termos e da política de privacidade.
- **RF-002 — Impedir e-mails duplicados:** impedir a criação de mais de uma conta com o mesmo e-mail.
- **RF-003 — Autenticar usuário:** permitir login por meio de e-mail e senha.
- **RF-004 — Informar credenciais inválidas:** apresentar uma mensagem genérica quando as credenciais forem inválidas, sem revelar se o e-mail está cadastrado.
- **RF-005 — Manter sessão:** manter o usuário autenticado ao atualizar a página enquanto a sessão for válida.
- **RF-006 — Encerrar sessão:** permitir que o usuário realize logout.
- **RF-007 — Proteger páginas privadas:** impedir o acesso de usuários não autenticados às páginas privadas.
- **RF-008 — Atualizar perfil:** permitir que o usuário altere seus dados pessoais e objetivo.
- **RF-009 — Alterar senha:** permitir a alteração da senha por um usuário autenticado.
- **RF-010 — Excluir conta:** permitir que o usuário exclua sua conta mediante confirmação.

O cadastro inicial deverá solicitar apenas os dados essenciais. Após o primeiro login, a configuração do perfil deverá permitir o preenchimento de data de nascimento, altura, objetivo e frequência de treino opcional.

### 2.2 Medições corporais

- **RF-011 — Cadastrar medição:** permitir que o usuário registre uma medição corporal.
- **RF-012 — Definir data do registro:** preencher automaticamente a data atual e permitir sua alteração.
- **RF-013 — Exigir dados mínimos:** exigir peso e data para concluir um registro.
- **RF-014 — Registrar medidas opcionais:** permitir o preenchimento opcional das demais medidas corporais.
- **RF-015 — Consultar medições:** listar as medições do usuário em ordem cronológica.
- **RF-016 — Visualizar medição:** apresentar todos os dados de uma medição selecionada.
- **RF-017 — Editar medição:** permitir a alteração de uma medição existente.
- **RF-018 — Excluir medição:** permitir a exclusão mediante confirmação.
- **RF-019 — Comparar medições:** calcular diferenças entre uma medição e sua antecessora.
- **RF-020 — Isolar medições:** impedir o acesso ou alteração de medições pertencentes a outra conta.
- **RF-021 — Apresentar estado vazio:** informar quando o usuário ainda não possuir medições.

Campos obrigatórios: data e peso em quilogramas.

Campos opcionais: pescoço, ombro, tórax, cintura, abdômen, quadril, bíceps esquerdo e direito, coxa esquerda e direita, panturrilha esquerda e direita, percentual de gordura e observações.

### 2.3 Histórico, gráficos e dashboard

- **RF-022 — Ordenar histórico:** apresentar as medições da mais recente para a mais antiga.
- **RF-023 — Consultar registro histórico:** permitir selecionar uma medição para consultar seus valores.
- **RF-024 — Exibir gráfico de peso:** apresentar a evolução do peso ao longo do tempo.
- **RF-025 — Filtrar período:** permitir alternar os gráficos entre períodos de 1, 3, 6 e 12 meses.
- **RF-026 — Selecionar indicador:** permitir visualizar no gráfico outras medidas que possuam dados.
- **RF-027 — Apresentar variação:** calcular a diferença entre o primeiro e o último registro do período.
- **RF-028 — Tratar dados insuficientes:** informar quando não houver dados suficientes para comparação.
- **RF-029 — Atualizar evolução:** recalcular gráficos e indicadores depois de criar, editar ou excluir uma medição.
- **RF-030 — Apresentar medição atual:** exibir no dashboard a medição mais recente.
- **RF-031 — Comparar medição atual:** comparar os principais valores com a medição anterior.
- **RF-032 — Apresentar medidas principais:** exibir peso, cintura, abdômen e quadril quando disponíveis.
- **RF-033 — Resumir dieta ativa:** apresentar no dashboard informações da dieta ativa.
- **RF-034 — Resumir frequência de registros:** apresentar a quantidade de medições realizadas no período.
- **RF-035 — Alertar atraso:** informar quando o usuário estiver há sete dias ou mais sem registrar uma medição.
- **RF-036 — Acessar nova medição:** disponibilizar um atalho para cadastrar uma medição.
- **RF-037 — Acessar dieta:** disponibilizar um atalho para visualizar ou cadastrar uma dieta.
- **RF-038 — Tratar dashboard vazio:** apresentar estados adequados quando não houver medições ou dieta ativa.

O indicador de frequência de treino presente no protótipo será substituído por **Consistência de Medições**, pois o cadastro de treinos não pertence ao escopo do MVP.

### 2.4 Dietas

- **RF-039 — Cadastrar dieta:** permitir que o usuário crie uma dieta.
- **RF-040 — Consultar dietas:** listar as dietas cadastradas pelo usuário.
- **RF-041 — Visualizar dieta:** apresentar todos os dados de uma dieta selecionada.
- **RF-042 — Editar dieta:** permitir a alteração de uma dieta editável.
- **RF-043 — Excluir dieta:** permitir a exclusão mediante confirmação e observância das regras de negócio.
- **RF-044 — Ativar dieta:** permitir que uma dieta seja definida como ativa.
- **RF-045 — Finalizar dieta:** permitir que uma dieta ativa seja finalizada.
- **RF-046 — Consultar dietas finalizadas:** manter dietas finalizadas disponíveis no histórico.
- **RF-047 — Limitar dieta ativa:** permitir somente uma dieta ativa por usuário.
- **RF-048 — Isolar dietas:** impedir o acesso ou alteração de dietas pertencentes a outra conta.
- **RF-049 — Apresentar estado vazio:** informar quando ainda não houver dietas cadastradas.

Campos obrigatórios: nome, data de início, objetivo e situação.

Campos opcionais: descrição ou orientações, data de término, meta diária de calorias, proteínas, carboidratos e gorduras.

Situações: `RASCUNHO`, `ATIVA` e `FINALIZADA`.

### 2.5 Refeições

- **RF-050 — Cadastrar refeição:** permitir adicionar refeições a uma dieta.
- **RF-051 — Editar refeição:** permitir alterar uma refeição editável.
- **RF-052 — Excluir refeição:** permitir excluir uma refeição mediante confirmação.
- **RF-053 — Reorganizar refeições:** permitir alterar a ordem das refeições.
- **RF-054 — Apresentar ordem:** exibir as refeições na ordem definida pelo usuário.
- **RF-055 — Somar nutrientes:** calcular a soma dos valores nutricionais informados nas refeições.
- **RF-056 — Comparar metas:** comparar os totais das refeições com as metas informadas na dieta.
- **RF-057 — Aceitar nutrientes opcionais:** permitir refeições sem valores nutricionais quando houver apenas descrição.

Campos obrigatórios: nome da refeição e descrição dos alimentos.

Campos opcionais: horário, calorias, proteínas, carboidratos, gorduras e observações.

## 3. Requisitos não funcionais

### 3.1 Segurança e privacidade

- **RNF-001:** armazenar senhas somente após aplicação de algoritmo seguro de hash.
- **RNF-002:** nunca retornar senhas ou hashes nas respostas da API.
- **RNF-003:** autenticar usuários por meio de tokens com tempo limitado.
- **RNF-004:** armazenar o token de renovação em cookie `HttpOnly`.
- **RNF-005:** utilizar cookies seguros em produção.
- **RNF-006:** exigir autenticação nos endpoints que manipulem dados pessoais.
- **RNF-007:** filtrar medições, dietas e refeições pelo usuário autenticado.
- **RNF-008:** validar os dados no frontend e novamente no backend.
- **RNF-009:** não revelar detalhes internos em mensagens de erro.
- **RNF-010:** limitar tentativas repetidas de login.
- **RNF-011:** invalidar a sessão no logout.
- **RNF-012:** exigir confirmação de senha para alterações sensíveis.
- **RNF-013:** exigir confirmação explícita para exclusões de conta ou dados.
- **RNF-014:** não armazenar credenciais no código-fonte.
- **RNF-015:** manter configurações sensíveis em variáveis de ambiente.
- **RNF-016:** utilizar HTTPS em produção.
- **RNF-017:** coletar somente dados necessários ao MVP.
- **RNF-018:** permitir que o usuário exclua sua conta e seus dados.
- **RNF-019:** registrar datas de criação e atualização dos principais dados.
- **RNF-020:** não utilizar dados para diagnóstico ou recomendações médicas automáticas.

### 3.2 Usabilidade e responsividade

- **RNF-021:** apresentar a interface em português do Brasil.
- **RNF-022:** funcionar em computadores, tablets e celulares.
- **RNF-023:** reorganizar o menu lateral em telas pequenas.
- **RNF-024:** manter identidade visual consistente entre as páginas.
- **RNF-025:** apresentar mensagens claras de sucesso, erro e confirmação.
- **RNF-026:** informar quando uma operação estiver sendo processada.
- **RNF-027:** apresentar estados vazios quando ainda não houver dados.
- **RNF-028:** preservar dados digitados quando ocorrer um erro recuperável.
- **RNF-029:** solicitar confirmação antes de ações destrutivas.
- **RNF-030:** destacar a página atual no menu.
- **RNF-031:** utilizar formatos brasileiros para datas e números exibidos.

### 3.3 Acessibilidade

- **RNF-032:** permitir navegação por teclado.
- **RNF-033:** apresentar indicador visual de foco.
- **RNF-034:** associar campos de formulário aos respectivos rótulos.
- **RNF-035:** fornecer nomes acessíveis para botões representados apenas por ícones.
- **RNF-036:** utilizar contraste adequado entre texto e fundo.
- **RNF-037:** não utilizar somente cores para comunicar estados.
- **RNF-038:** respeitar a preferência de redução de movimentos.
- **RNF-039:** apresentar mensagens de validação compreensíveis e associadas aos campos.

### 3.4 Desempenho e compatibilidade

- **RNF-040:** carregar as páginas principais em até três segundos em condições normais.
- **RNF-041:** apresentar resposta visual imediata às ações do usuário.
- **RNF-042:** utilizar paginação em históricos extensos.
- **RNF-043:** evitar carregar dados desnecessários para a página atual.
- **RNF-044:** funcionar nas versões recentes de Chrome, Firefox, Edge e Safari.
- **RNF-045:** otimizar imagens e recursos estáticos.
- **RNF-046:** evitar consultas repetidas e desnecessárias à API.

### 3.5 Código e arquitetura

- **RNF-047:** utilizar TypeScript no frontend.
- **RNF-048:** utilizar tipagem e validação de dados no backend.
- **RNF-049:** separar interface, regras de negócio e acesso ao banco.
- **RNF-050:** manter arquivos e funções com responsabilidades bem definidas.
- **RNF-051:** aplicar formatação e análise estática de código.
- **RNF-052:** documentar decisões técnicas relevantes.
- **RNF-053:** manter um arquivo `.env.example` sem informações secretas.
- **RNF-054:** versionar alterações do banco por migrations.
- **RNF-055:** documentar automaticamente os endpoints da API.
- **RNF-056:** manter instruções de instalação e execução no `README.md`.

### 3.6 Testes

- **RNF-057:** testar as principais regras de autenticação.
- **RNF-058:** testar o isolamento de dados entre usuários.
- **RNF-059:** testar criação, edição e exclusão de medições.
- **RNF-060:** testar criação, ativação e finalização de dietas.
- **RNF-061:** testar os principais formulários do frontend.
- **RNF-062:** executar automaticamente os testes antes da publicação.
- **RNF-063:** impedir a integração de código que não passe nas verificações de qualidade.

### 3.7 Execução e publicação

- **RNF-064:** permitir a execução do projeto com Docker Compose.
- **RNF-065:** disponibilizar configurações separadas para desenvolvimento e produção.
- **RNF-066:** disponibilizar um endpoint de verificação de saúde da API.
- **RNF-067:** registrar erros importantes sem armazenar senhas ou tokens.
- **RNF-068:** utilizar integração contínua com GitHub Actions.
- **RNF-069:** configurar frontend, backend e banco por variáveis de ambiente.
- **RNF-070:** disponibilizar a aplicação em endereço público ao final do projeto.

## 4. Regras de negócio

### 4.1 Usuário e autenticação

- **RN-001:** cada e-mail poderá estar associado a apenas uma conta.
- **RN-002:** o e-mail será padronizado sem diferenciar letras maiúsculas e minúsculas.
- **RN-003:** a senha deverá atender aos critérios mínimos de segurança.
- **RN-004:** somente o usuário autenticado poderá consultar ou alterar seus dados.
- **RN-005:** a alteração de senha exigirá a senha atual.
- **RN-006:** a exclusão da conta exigirá senha e confirmação explícita.
- **RN-007:** a exclusão da conta removerá também suas medições, dietas e refeições.
- **RN-008:** o objetivo deverá ser emagrecimento, ganho de massa ou manutenção.

### 4.2 Medições

- **RN-009:** cada usuário poderá possuir somente uma medição por data.
- **RN-010:** a data da medição não poderá estar no futuro.
- **RN-011:** o peso será obrigatório e maior que zero.
- **RN-012:** medidas preenchidas serão numéricas e maiores que zero.
- **RN-013:** campos não preenchidos serão armazenados como ausentes, nunca como zero.
- **RN-014:** comparações utilizarão a medição imediatamente anterior à selecionada.
- **RN-015:** somente campos presentes nas duas medições poderão ser comparados.
- **RN-016:** excluir ou editar uma medição recalculará indicadores e gráficos.
- **RN-017:** a frequência semanal será uma recomendação, não uma obrigação.
- **RN-018:** o usuário somente poderá alterar ou excluir as próprias medições.

### 4.3 Dietas

- **RN-019:** toda dieta deverá iniciar como rascunho.
- **RN-020:** uma dieta somente poderá ser ativada quando possuir nome, objetivo, data inicial e ao menos uma refeição.
- **RN-021:** cada usuário poderá possuir apenas uma dieta ativa.
- **RN-022:** ativar uma nova dieta exigirá confirmação quando já houver outra ativa.
- **RN-023:** ao confirmar a nova ativação, a dieta anterior será finalizada.
- **RN-024:** uma dieta finalizada permanecerá disponível para consulta.
- **RN-025:** dietas finalizadas não poderão ser editadas.
- **RN-026:** modificar uma dieta finalizada exigirá a criação de uma cópia como rascunho.
- **RN-027:** a data final não poderá ser anterior à data inicial.
- **RN-028:** dietas e refeições somente poderão ser consultadas ou alteradas pelo proprietário.
- **RN-029:** excluir uma dieta removerá suas refeições.
- **RN-030:** uma dieta ativa não poderá ser excluída antes de ser finalizada.

### 4.4 Refeições e valores nutricionais

- **RN-031:** toda refeição deverá pertencer a uma dieta.
- **RN-032:** uma refeição deverá possuir nome e descrição dos alimentos.
- **RN-033:** valores nutricionais serão opcionais e, quando preenchidos, não poderão ser negativos.
- **RN-034:** os totais da dieta serão calculados a partir das refeições.
- **RN-035:** valores não informados não serão considerados como consumo real.
- **RN-036:** a ordem das refeições será definida dentro de cada dieta.
- **RN-037:** refeições de dietas finalizadas não poderão ser alteradas.
- **RN-038:** o sistema não recomendará metas, alimentos ou alterações nutricionais automaticamente.

### 4.5 Dashboard e evolução

- **RN-039:** a medição atual será o registro de data mais recente.
- **RN-040:** indicadores comparativos dependerão da existência de ao menos duas medições.
- **RN-041:** a dieta apresentada no dashboard será a dieta ativa.
- **RN-042:** a consistência será calculada com base nas semanas que possuírem ao menos uma medição.
- **RN-043:** a ausência de dados apresentará orientação para o primeiro cadastro, sem valores simulados.
- **RN-044:** gráficos serão construídos somente com dados reais cadastrados pelo usuário.

## 5. Rastreabilidade

Os identificadores deste documento deverão ser utilizados em:

- histórias de usuário e tarefas do backlog;
- critérios de aceitação;
- nomes ou descrições dos testes;
- documentação das entregas;
- revisão do escopo do MVP.

## 6. Critério de aprovação

Esta especificação foi construída e aprovada antes do início da implementação. Mudanças futuras deverão ser registradas, avaliadas quanto ao impacto no MVP e refletidas em uma nova versão do documento.

## 7. Próximo passo

O próximo passo será transformar os requisitos em histórias de usuário, critérios de aceitação e um backlog priorizado para orientar o desenvolvimento incremental.
