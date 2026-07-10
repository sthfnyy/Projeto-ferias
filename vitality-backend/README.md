# VITALITY — Backend

Backend do sistema nutricional **VITALITY**, em **FastAPI + SQLAlchemy 2.0 + SQLite**,
com arquitetura limpa (separação de camadas) e empacotamento em Docker com volume
persistente.

## Estrutura

```
vitality-backend/
├── app/
│   ├── main.py            # Ponto de entrada FastAPI (routers + CORS + startup)
│   ├── database.py        # Engine, sessão, Base e get_db (injeção de dependência)
│   ├── models.py          # Modelos ORM: Diet, Measurement, Config
│   ├── schemas.py         # Schemas Pydantic (entrada/saída)
│   └── routers/
│       ├── diets.py         # POST/GET /api/diets, PATCH .../activate
│       ├── measurements.py  # POST/GET /api/measurements
│       ├── analytics.py     # GET /api/analytics/{dashboard,history}
│       └── config.py        # GET/PUT /api/config (bônus)
├── requirements.txt
├── Dockerfile
├── docker-compose.yml     # Persiste o banco no volume 'vitality_data'
└── .dockerignore
```

## Como rodar

### Docker (recomendado)
```bash
docker compose up --build
```
API em `http://localhost:8000` · Docs interativas em `http://localhost:8000/docs`.
O banco fica no volume `vitality_data` e sobrevive a `docker compose down`.

### Local (sem Docker)
```bash
pip install -r requirements.txt
uvicorn app.main:app --reload
```

## Endpoints

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/api/diets` | Cria uma dieta (pode nascer ativa). |
| GET | `/api/diets` | Histórico completo de dietas. |
| PATCH | `/api/diets/{id}/activate` | Ativa uma dieta e desativa as demais atomicamente. |
| POST | `/api/measurements` | Registra pesagem/antropometria (vincula à dieta ativa se `diet_id` omitido). |
| GET | `/api/measurements` | Histórico cronológico (data crescente). |
| GET | `/api/analytics/dashboard` | Último registro + deltas vs. anterior + dieta ativa. |
| GET | `/api/analytics/history` | Série temporal (peso, gordura, massa magra, cintura) + nome da dieta vigente. |
| GET/PUT | `/api/config[/{key}]` | Armazenamento chave/valor. |
| GET | `/health` | Healthcheck. |

## Notas de arquitetura

- **Ativação atômica:** o endpoint `activate` faz `UPDATE diets SET is_active=false`
  seguido de `is_active=true` na dieta alvo, num único `commit` — impossível haver
  duas dietas ativas.
- **Vínculo automático:** ao registrar medição sem `diet_id`, o backend busca a
  dieta ativa vigente e vincula a medição a ela.
- **Deltas:** calculados campo a campo entre os dois registros mais recentes.
- **History:** `LEFT JOIN` com `diets` para preservar medições sem dieta vinculada.
