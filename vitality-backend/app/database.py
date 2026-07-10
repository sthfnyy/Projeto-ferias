"""
Camada de conexão com o banco de dados (SQLite via SQLAlchemy 2.0).

O caminho do banco é lido da variável de ambiente DATABASE_URL. Em produção
(Docker) ele aponta para o volume persistente montado em /data, garantindo que
os dados sobrevivam à recriação do container.
"""
import os

from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker, Session

# Ex.: sqlite:////data/vitality.db  (4 barras => caminho absoluto)
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./vitality.db")

# check_same_thread=False é necessário para o SQLite funcionar com o pool de
# threads do FastAPI/Uvicorn.
engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False},
    echo=False,
)

SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)


class Base(DeclarativeBase):
    """Base declarativa para todos os modelos ORM."""
    pass


def get_db() -> Session:
    """Dependência do FastAPI: fornece uma sessão e garante o fechamento."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def init_db() -> None:
    """Cria as tabelas caso não existam (chamado no startup da aplicação)."""
    # Import local para evitar import circular no carregamento do módulo.
    from app import models  # noqa: F401

    Base.metadata.create_all(bind=engine)
