"""
Rotas de medições (pesagem / antropometria).

  POST  /api/measurements  -> registra uma medição vinculada à dieta ativa.
  GET   /api/measurements  -> histórico cronológico (data crescente).
"""
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app import models, schemas
from app.database import get_db

router = APIRouter(prefix="/api/measurements", tags=["measurements"])


@router.post(
    "", response_model=schemas.MeasurementOut, status_code=status.HTTP_201_CREATED
)
def create_measurement(
    payload: schemas.MeasurementCreate, db: Session = Depends(get_db)
):
    """
    Registra uma medição. Se `diet_id` não for informado, vincula
    automaticamente à dieta ativa vigente (se houver).
    """
    data = payload.model_dump()
    diet_id = data.get("diet_id")

    if diet_id is None:
        active = db.scalar(
            select(models.Diet).where(models.Diet.is_active.is_(True))
        )
        data["diet_id"] = active.id if active else None
    else:
        # Valida a FK explicitamente para retornar 400 amigável.
        if db.get(models.Diet, diet_id) is None:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Dieta {diet_id} inexistente.",
            )

    measurement = models.Measurement(**data)
    db.add(measurement)
    db.commit()
    db.refresh(measurement)
    return measurement


@router.get("", response_model=list[schemas.MeasurementOut])
def list_measurements(db: Session = Depends(get_db)):
    """Histórico cronológico ordenado por data crescente."""
    stmt = select(models.Measurement).order_by(
        models.Measurement.date.asc(), models.Measurement.id.asc()
    )
    return db.scalars(stmt).all()
