## Banco de dados

O PostgreSQL é executado com Docker Compose.

Na raiz do projeto:

```powershell
docker compose up -d postgres
```

Verificar o estado:

```powershell
docker compose ps
```

Parar o container sem remover os dados:

```powershell
docker compose stop postgres
```

Iniciar novamente:

```powershell
docker compose start postgres
```

Parar e remover o container, preservando o volume:

```powershell
docker compose down
```

> O comando `docker compose down -v` também remove o volume e apaga os dados. Deve ser usado apenas quando a perda dos dados for intencional.

## Migrations

Consultar a migration atual:

```powershell
python -m alembic current
```

Aplicar todas as migrations pendentes:

```powershell
python -m alembic upgrade head
```

Consultar o histórico:

```powershell
python -m alembic history
```

Desfazer a última migration:

```powershell
python -m alembic downgrade -1
```

Criar uma nova migration manual:

```powershell
python -m alembic revision -m "descricao da alteracao"
```

Quando os modelos existirem, poderão ser geradas migrations com comparação automática:

```powershell
python -m alembic revision --autogenerate -m "descricao da alteracao"
```

Toda migration gerada automaticamente deverá ser revisada antes de ser aplicada.

## Teste de integração

O teste de conexão exige que o PostgreSQL esteja em execução:

```powershell
python -m pytest tests/test_database.py
```