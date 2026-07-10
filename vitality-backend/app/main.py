"""
VITALITY — Backend (FastAPI).

Ponto de entrada da aplicação: registra routers, configura CORS e inicializa
o banco no startup.
"""
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import init_db
from app.routers import analytics, config, diets, measurements


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Cria as tabelas ao subir (idempotente).
    init_db()
    yield


app = FastAPI(
    title="VITALITY API",
    description="Backend do sistema nutricional VITALITY.",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS liberado para o frontend consumir a API. Em produção, restrinja as origens.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(diets.router)
app.include_router(measurements.router)
app.include_router(analytics.router)
app.include_router(config.router)


@app.get("/health", tags=["health"])
def health():
    return {"status": "ok"}
