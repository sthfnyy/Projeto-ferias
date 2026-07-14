# Visão do Produto — VITALITY

**Versão:** 1.0  
**Status:** Aprovado  
**Produto:** VITALITY  
**Tipo:** Aplicação web de acompanhamento pessoal de evolução física e planejamento alimentar

## 1. Visão geral

O VITALITY é uma aplicação web de autogestão destinada a pessoas que praticam atividades físicas e desejam acompanhar, de forma simples e autônoma, sua evolução corporal e seu planejamento alimentar.

A plataforma centralizará informações que normalmente ficam distribuídas entre anotações, planilhas e aplicativos diferentes. Cada usuário será responsável pelo cadastro e gerenciamento dos próprios dados, incluindo perfil, objetivos, medidas corporais, dietas e refeições.

## 2. Problema

Pessoas que praticam atividades físicas nem sempre têm acesso a uma plataforma simples para registrar e acompanhar autonomamente suas medidas corporais, evolução e planejamento alimentar. Muitas soluções são direcionadas a profissionais ou disponibilizadas ao atleta somente durante um acompanhamento contratado, dificultando o acesso contínuo às próprias informações.

Sem um histórico organizado, pequenas mudanças corporais podem passar despercebidas, prejudicando a avaliação dos resultados e a motivação. Além disso, a percepção visual pode não representar com precisão a evolução alcançada. Dessa forma, existe a necessidade de uma ferramenta acessível que permita ao atleta centralizar seus registros, acompanhar indicadores mais objetivos e avaliar sua evolução ao longo do tempo.

## 3. Público-alvo

O VITALITY é destinado principalmente a pessoas que praticam atividades físicas e desejam acompanhar sua evolução corporal e alimentar com mais autonomia. O público inclui pessoas com rotinas intensas de estudo ou trabalho, que enfrentam dificuldades para manter constância nos treinos e no planejamento alimentar, especialmente quando os resultados não são percebidos rapidamente.

A aplicação também poderá apoiar usuários que precisam organizar melhor seus registros durante um processo de mudança de hábitos. Por meio da visualização do histórico, das medidas e da alimentação planejada, o usuário poderá observar mudanças graduais e estabelecer expectativas mais realistas sobre sua evolução.

### 3.1 Persona inicial

- **Perfil:** pessoa com rotina integral de estudos ou trabalho que busca melhorar sua saúde e composição corporal;
- **Objetivo:** acompanhar os resultados da alimentação planejada e da atividade física;
- **Dificuldades:** manter constância, perceber mudanças graduais e lidar com a expectativa de resultados rápidos;
- **Necessidade:** registrar informações de maneira simples e visualizar sua evolução ao longo do tempo;
- **Comportamento:** utiliza celular ou computador para organizar sua rotina e consultar seu progresso.

## 4. Proposta de valor

O VITALITY permitirá que o usuário registre periodicamente suas medidas corporais, peso e planejamento alimentar, reunindo essas informações em um histórico visual de fácil compreensão. Após algumas semanas, o atleta poderá comparar seus registros e identificar mudanças, inclusive aquelas que ainda não sejam facilmente percebidas visualmente.

A organização desses dados ajudará o usuário a avaliar sua adaptação à rotina planejada, manter expectativas mais realistas e reconhecer progressos graduais. As informações também poderão apoiar conversas mais objetivas com nutricionistas, médicos ou profissionais de educação física quando houver acompanhamento especializado.

> **Proposta de valor resumida:** o VITALITY transforma registros corporais e alimentares em uma visão clara da evolução do atleta.

## 5. Objetivo do produto

Desenvolver uma aplicação web que permita ao atleta registrar e acompanhar autonomamente medidas corporais, peso, objetivos e planejamento alimentar, apresentando sua evolução de forma simples e visual. A plataforma pretende apoiar a organização, a constância e a percepção de mudanças graduais.

Inicialmente, o VITALITY atenderá usuários com os seguintes objetivos:

- emagrecimento;
- ganho de massa muscular;
- manutenção e acompanhamento corporal.

## 6. Escopo do MVP

A primeira versão funcional do VITALITY incluirá:

1. cadastro, login e logout;
2. cadastro e atualização do perfil e do objetivo do atleta;
3. registro periódico de peso e medidas corporais;
4. consulta ao histórico de medições;
5. visualização de gráficos de evolução;
6. cadastro e gerenciamento de dietas;
7. cadastro e gerenciamento de refeições pertencentes às dietas;
8. dashboard com resumo das informações do atleta.

## 7. Fora do escopo do MVP

Os seguintes recursos não farão parte da primeira versão:

- exportação de relatórios em PDF;
- lembretes e notificações;
- autenticação por biometria ou passkey;
- integração com relógios e aplicativos de saúde;
- compartilhamento direto de dados com profissionais;
- área para nutricionistas ou profissionais de educação física;
- acompanhamento específico para síndrome dos ovários policísticos e resistência à insulina;
- upload de fotos de evolução;
- recomendações automáticas;
- aplicativo móvel nativo;
- pagamentos e assinaturas.

Esses itens poderão ser avaliados após a conclusão e validação do MVP.

## 8. Critérios de sucesso

O MVP será considerado concluído quando:

- um usuário conseguir criar uma conta, entrar e sair com segurança;
- cada usuário conseguir acessar somente os próprios dados;
- o atleta conseguir definir e atualizar seu perfil e objetivo;
- for possível cadastrar peso e medidas corporais;
- os registros forem apresentados corretamente no histórico;
- os gráficos representarem a evolução com base nos dados cadastrados;
- o usuário conseguir criar, editar, ativar e finalizar uma dieta;
- cada dieta puder conter diferentes refeições;
- o dashboard apresentar a medição atual, a evolução e a dieta ativa;
- a interface funcionar adequadamente em computadores e dispositivos móveis;
- os principais fluxos possuírem testes automatizados;
- frontend, backend e banco de dados funcionarem de forma integrada;
- o projeto puder ser executado com Docker;
- a aplicação estiver publicada e documentada.

## 9. Premissas e limitações

- Cada conta representará um único atleta.
- O usuário será responsável por cadastrar e manter os próprios dados.
- A frequência sugerida para as medições será semanal, mas o sistema não prometerá resultados em um período específico.
- A aplicação apresentará dados informados pelo usuário e não realizará diagnóstico ou prescrição.
- Alimentos e resultados serão apresentados de maneira neutra, evitando mensagens que estimulem culpa ou expectativas corporais irreais.
- Os resultados podem variar conforme fatores individuais e condições de medição.

## 10. Aviso de responsabilidade

O VITALITY é uma ferramenta de organização e acompanhamento pessoal. A aplicação não substitui avaliação, diagnóstico, prescrição ou tratamento realizado por médicos, nutricionistas, psicólogos ou profissionais de educação física.

## 11. Visão futura

Após a conclusão do MVP, o produto poderá evoluir para oferecer recursos de compartilhamento com profissionais, notificações, relatórios e integrações externas.

Também poderá ser estudado um modo de acompanhamento direcionado a mulheres com síndrome dos ovários policísticos e resistência à insulina. Essa expansão deverá ser desenvolvida com cuidados adicionais de privacidade, pesquisa e validação por profissionais qualificados, sem oferecer diagnósticos ou recomendações médicas automáticas.

## 12. Próximo passo

Com a visão do produto aprovada, a próxima atividade será o levantamento e a documentação dos requisitos funcionais, requisitos não funcionais e regras de negócio do MVP.
