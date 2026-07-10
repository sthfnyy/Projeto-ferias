"""
Rotas de configuração (armazenamento chave/valor).

  GET  /api/config          -> lista todas as chaves.
  GET  /api/config/{key}    -> lê uma chave.
  PUT  /api/config/{key}    -> cria/atualiza (upsert) uma chave.
"""
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app import models, schemas
from app.database import get_db

router = APIRouter(prefix="/api/config", tags=["config"])


@router.get("", response_model=list[schemas.ConfigOut])
def list_config(db: Session = Depends(get_db)):
    return db.scalars(select(models.Config)).all()


@router.get("/{key}", response_model=schemas.ConfigOut)
def get_config(key: str, db: Session = Depends(get_db)):
    item = db.get(models.Config, key)
    if item is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Chave não encontrada.")
    return item


@router.put("/{key}", response_model=schemas.ConfigOut)
def upsert_config(key: str, payload: schemas.ConfigUpsert, db: Session = Depends(get_db)):
    item = db.get(models.Config, key)
    if item is None:
        item = models.Config(key=key, value=payload.value)
        db.add(item)
    else:
        item.value = payload.value
    db.commit()
    db.refresh(item)
    return item
