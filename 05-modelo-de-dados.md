# Modelo de Dados — VITALITY

**Versão:** 1.0  
**Status:** Aprovado para o MVP  
**Banco:** PostgreSQL

## 1. Objetivo

Definir as entidades, relacionamentos e restrições necessárias para cadastro, perfil, medições, dietas, refeições e autenticação do VITALITY.

## 2. Diagrama entidade-relacionamento

```mermaid
erDiagram
    USERS ||--|| ATHLETE_PROFILES : possui
    USERS ||--o{ MEASUREMENTS : registra
    USERS ||--o{ DIETS : cria
    USERS ||--o{ REFRESH_SESSIONS : autentica
    DIETS ||--o{ MEALS : contem
```

## 3. Entidades

### 3.1 `users`

Responsável pelos dados de identidade e acesso.

| Campo | Tipo | Regra |
|---|---|---|
| `id` | UUID | chave primária |
| `name` | VARCHAR(120) | obrigatório |
| `email` | VARCHAR(255) | obrigatório, único e normalizado |
| `password_hash` | VARCHAR(255) | obrigatório, nunca retornado pela API |
| `terms_accepted_at` | TIMESTAMPTZ | obrigatório |
| `profile_completed` | BOOLEAN | padrão `false` |
| `is_active` | BOOLEAN | padrão `true` |
| `created_at` | TIMESTAMPTZ | preenchimento automático |
| `updated_at` | TIMESTAMPTZ | atualização automática |

O e-mail será armazenado em letras minúsculas e sem espaços externos. A senha em texto puro nunca será persistida.

### 3.2 `athlete_profiles`

Armazena informações do acompanhamento do atleta sem misturá-las aos dados de autenticação.

| Campo | Tipo | Regra |
|---|---|---|
| `id` | UUID | chave primária |
| `user_id` | UUID | único, obrigatório, FK para `users` |
| `birth_date` | DATE | opcional, não futura |
| `height_cm` | NUMERIC(5,2) | opcional, maior que zero |
| `goal` | ENUM | `WEIGHT_LOSS`, `MUSCLE_GAIN` ou `MAINTENANCE` |
| `weekly_training_frequency` | SMALLINT | opcional, entre 0 e 14 |
| `created_at` | TIMESTAMPTZ | preenchimento automático |
| `updated_at` | TIMESTAMPTZ | atualização automática |

### 3.3 `measurements`

| Campo | Tipo | Regra |
|---|---|---|
| `id` | UUID | chave primária |
| `user_id` | UUID | obrigatório, FK para `users` |
| `measured_at` | DATE | obrigatório, não futuro |
| `weight_kg` | NUMERIC(6,2) | obrigatório, maior que zero |
| `neck_cm` | NUMERIC(6,2) | opcional, maior que zero |
| `shoulder_cm` | NUMERIC(6,2) | opcional, maior que zero |
| `chest_cm` | NUMERIC(6,2) | opcional, maior que zero |
| `waist_cm` | NUMERIC(6,2) | opcional, maior que zero |
| `abdomen_cm` | NUMERIC(6,2) | opcional, maior que zero |
| `hip_cm` | NUMERIC(6,2) | opcional, maior que zero |
| `left_biceps_cm` | NUMERIC(6,2) | opcional, maior que zero |
| `right_biceps_cm` | NUMERIC(6,2) | opcional, maior que zero |
| `left_thigh_cm` | NUMERIC(6,2) | opcional, maior que zero |
| `right_thigh_cm` | NUMERIC(6,2) | opcional, maior que zero |
| `left_calf_cm` | NUMERIC(6,2) | opcional, maior que zero |
| `right_calf_cm` | NUMERIC(6,2) | opcional, maior que zero |
| `body_fat_percentage` | NUMERIC(5,2) | opcional, entre 0 e 100 |
| `notes` | TEXT | opcional |
| `created_at` | TIMESTAMPTZ | preenchimento automático |
| `updated_at` | TIMESTAMPTZ | atualização automática |

Restrições:

- combinação única entre `user_id` e `measured_at`;
- campos opcionais ausentes serão `NULL`, nunca zero;
- índice em `user_id, measured_at` para histórico e gráficos.

### 3.4 `diets`

| Campo | Tipo | Regra |
|---|---|---|
| `id` | UUID | chave primária |
| `user_id` | UUID | obrigatório, FK para `users` |
| `name` | VARCHAR(150) | obrigatório |
| `goal` | VARCHAR(150) | obrigatório |
| `description` | TEXT | opcional |
| `start_date` | DATE | obrigatório |
| `end_date` | DATE | opcional, não anterior ao início |
| `status` | ENUM | `DRAFT`, `ACTIVE` ou `FINISHED` |
| `target_calories` | NUMERIC(8,2) | opcional, não negativo |
| `target_protein_g` | NUMERIC(8,2) | opcional, não negativo |
| `target_carbohydrate_g` | NUMERIC(8,2) | opcional, não negativo |
| `target_fat_g` | NUMERIC(8,2) | opcional, não negativo |
| `source_diet_id` | UUID | opcional, referência à dieta copiada |
| `created_at` | TIMESTAMPTZ | preenchimento automático |
| `updated_at` | TIMESTAMPTZ | atualização automática |

Restrições:

- índice parcial para permitir apenas uma dieta `ACTIVE` por usuário;
- índice em `user_id, status`;
- uma dieta finalizada será imutável pelas regras da aplicação;
- `source_diet_id` permitirá rastrear cópias sem alterar a versão original.

### 3.5 `meals`

| Campo | Tipo | Regra |
|---|---|---|
| `id` | UUID | chave primária |
| `diet_id` | UUID | obrigatório, FK para `diets` |
| `name` | VARCHAR(120) | obrigatório |
| `description` | TEXT | obrigatório |
| `scheduled_time` | TIME | opcional |
| `calories` | NUMERIC(8,2) | opcional, não negativo |
| `protein_g` | NUMERIC(8,2) | opcional, não negativo |
| `carbohydrate_g` | NUMERIC(8,2) | opcional, não negativo |
| `fat_g` | NUMERIC(8,2) | opcional, não negativo |
| `notes` | TEXT | opcional |
| `position` | INTEGER | obrigatório, maior ou igual a zero |
| `created_at` | TIMESTAMPTZ | preenchimento automático |
| `updated_at` | TIMESTAMPTZ | atualização automática |

Restrições:

- exclusão da dieta removerá suas refeições;
- índice em `diet_id, position`;
- nutrientes ausentes permanecerão `NULL`;
- totais serão calculados a partir dos valores informados.

### 3.6 `refresh_sessions`

Controla renovação e revogação de sessões.

| Campo | Tipo | Regra |
|---|---|---|
| `id` | UUID | chave primária |
| `user_id` | UUID | obrigatório, FK para `users` |
| `token_hash` | VARCHAR(255) | obrigatório e único |
| `expires_at` | TIMESTAMPTZ | obrigatório |
| `revoked_at` | TIMESTAMPTZ | opcional |
| `created_at` | TIMESTAMPTZ | preenchimento automático |

O token de renovação em texto puro não será armazenado. Logout, mudança de senha e exclusão da conta revogarão as sessões aplicáveis.

## 4. Relacionamentos e exclusões

| Origem | Destino | Relação | Exclusão |
|---|---|---|---|
| `users` | `athlete_profiles` | 1:1 | cascata |
| `users` | `measurements` | 1:N | cascata |
| `users` | `diets` | 1:N | cascata |
| `users` | `refresh_sessions` | 1:N | cascata |
| `diets` | `meals` | 1:N | cascata |

## 5. Dados derivados

Não serão armazenados inicialmente:

- variação entre medições;
- totais nutricionais da dieta;
- percentual de consistência;
- valores do dashboard.

Esses valores serão calculados a partir dos registros persistidos, evitando inconsistências e duplicação. Uma otimização futura somente será considerada após medição real de desempenho.

## 6. Isolamento por usuário

Todas as consultas de medições e dietas deverão incluir o `user_id` extraído da sessão autenticada. O backend não confiará em um `user_id` recebido do frontend para autorizar dados.

Exemplo conceitual:

```text
usuário autenticado → user_id da sessão → consulta filtrada → registro do próprio usuário
```

## 7. Datas, unidades e precisão

- datas de medição e dieta utilizarão `DATE`;
- auditoria e sessões utilizarão `TIMESTAMPTZ` em UTC;
- peso será armazenado em quilogramas;
- medidas corporais serão armazenadas em centímetros;
- nutrientes serão armazenados em gramas;
- calorias serão armazenadas em quilocalorias;
- valores decimais utilizarão `NUMERIC`, evitando imprecisão de ponto flutuante.

## 8. Migrations

Toda alteração de esquema será registrada por migration Alembic. Migrations já aplicadas não deverão ser modificadas; correções serão realizadas por novas migrations.

Ordem inicial sugerida:

1. criar enums;
2. criar `users`;
3. criar `athlete_profiles`;
4. criar `measurements`;
5. criar `diets`;
6. criar `meals`;
7. criar `refresh_sessions`;
8. criar índices e restrições adicionais.

## 9. Privacidade

O banco conterá dados pessoais e corporais. O MVP deverá coletar somente informações necessárias, restringir o acesso ao proprietário e excluir os registros relacionados quando a conta for removida. Logs não deverão conter senha, token ou conteúdo alimentar desnecessário.

## 10. Próximo passo

Implementar o modelo incrementalmente. A primeira migration funcional deverá conter apenas as tabelas necessárias à autenticação e ao perfil; medições e dietas serão adicionadas nos respectivos marcos.

