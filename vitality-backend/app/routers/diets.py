"""
Rotas de dietas (protocolos nutricionais).

  POST   /api/diets                 -> cria uma dieta.
  GET    /api/diets                 -> lista o histórico completo.
  PATCH  /api/diets/{id}/activate   -> ativa uma dieta e desativa as demais
                                       de forma atômica.
"""
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app import models, schemas
from app.database import get_db

router = APIRouter(prefix="/api/diets", tags=["diets"])


@router.post("", response_model=schemas.DietOut, status_code=status.HTTP_201_CREATED)
def create_diet(payload: schemas.DietCreate, db: Session = Depends(get_db)):
    """Cria uma nova dieta. Se marcada como ativa, desativa as demais."""
    diet = models.Diet(**payload.model_dump())

    db.add(diet)

    # Se a nova dieta nasce ativa, garantimos exclusividade atômica.
    if diet.is_active:
        db.flush()  # garante o id da nova dieta
        db.query(models.Diet).filter(models.Diet.id != diet.id).update(
            {models.Diet.is_active: False}
        )

    db.commit()
    db.refresh(diet)
    return diet


@router.get("", response_model=list[schemas.DietOut])
def list_diets(db: Session = Depends(get_db)):
    """Histórico completo de dietas (mais recentes por data de início primeiro)."""
    stmt = select(models.Diet).order_by(
        models.Diet.start_date.desc(), models.Diet.id.desc()
    )
    return db.scalars(stmt).all()


@router.patch("/{diet_id}/activate", response_model=schemas.DietOut)
def activate_diet(diet_id: int, db: Session = Depends(get_db)):
    """
    Ativa o protocolo informado e desativa TODOS os outros dentro da mesma
    transação — nunca haverá mais de uma dieta ativa simultaneamente.
    """
    diet = db.get(models.Diet, diet_id)
    if diet is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Dieta não encontrada.",
        )

    # Passo 1: desativa todas.
    db.query(models.Diet).update({models.Diet.is_active: False})
    # Passo 2: ativa a alvo.
    diet.is_active = True

    db.commit()
    db.refresh(diet)
    return diet
