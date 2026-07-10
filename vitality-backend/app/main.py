"""
VITALITY — Backend (FastAPI).

Ponto de entrada da aplicação: registra routers, configura CORS e inicializa
o banco no startup.
"""

from contextlib import asynccontextmanager

from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
from sqlalchemy.orm import Session

from app.database import get_db, init_db
from app.routers import analytics, config, diets, measurements


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Cria as tabelas ao subir.
    init_db()
    yield


app = FastAPI(
    title="VITALITY API",
    description="Backend do sistema nutricional VITALITY.",
    version="1.0.0",
    lifespan=lifespan,
)


# CORS liberado para desenvolvimento.
# Posteriormente vamos restringir para a origem do frontend.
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
def health(db: Session = Depends(get_db)):
    try:
        db.execute(text("SELECT 1"))

        return {
            "status": "ok",
            "database": "connected",
        }

    except Exception as error:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Banco de dados indisponível.",
        ) from error