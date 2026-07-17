# Backend — VITALITY

API responsável pela autenticação, regras de negócio e persistência de dados do VITALITY.

## Tecnologias

- Python 3.13;
- FastAPI;
- Pydantic Settings;
- Uvicorn;
- Pytest;
- Ruff.

## Requisitos

- Python 3.13 ou superior;
- pip.

## Criar o ambiente virtual

No PowerShell:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

## Instalar as dependências

```powershell
python -m pip install -e ".[dev]"
```

## Executar a API

```powershell
python -m uvicorn app.main:app --reload
```

A API ficará disponível em:

```text
http://localhost:8000
```

## Endpoints iniciais

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/health` | Verifica a disponibilidade da API |
| GET | `/docs` | Documentação interativa Swagger |
| GET | `/redoc` | Documentação alternativa ReDoc |

## Qualidade do código

Analisar o código:

```powershell
python -m ruff check app tests
```

Corrigir problemas permitidos automaticamente:

```powershell
python -m ruff check app tests --fix
```

Formatar:

```powershell
python -m ruff format app tests
```

## Testes

```powershell
python -m pytest
```

## Estrutura

```text
app/
├── api/            # Endpoints e dependências
├── core/           # Configurações, banco e segurança
├── models/         # Modelos do banco
├── repositories/   # Consultas ao banco
├── schemas/        # Validação de entrada e saída
├── services/       # Regras de negócio
└── main.py         # Criação da aplicação

tests/              # Testes automatizados
```

## Variáveis de ambiente

Copie o arquivo de exemplo:

```powershell
Copy-Item .env.example .env
```

O arquivo `.env` é local e não deve ser enviado ao repositório.