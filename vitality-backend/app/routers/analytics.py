"""
Rotas de analytics (agregações para a Home e gráficos).

  GET  /api/analytics/dashboard -> último registro, deltas vs. anterior e
                                   dieta ativa.
  GET  /api/analytics/history   -> série temporal cruzada com o nome da dieta
                                   vigente em cada época.
"""
from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session

from app import models, schemas
from app.database import get_db

router = APIRouter(prefix="/api/analytics", tags=["analytics"])

# Campos numéricos usados no cálculo dos deltas do dashboard.
_DELTA_FIELDS = [
    "weight",
    "body_fat_percentage",
    "lean_mass_kg",
    "neck",
    "shoulder",
    "thorax",
    "biceps_l",
    "biceps_r",
    "waist",
    "abdomen",
    "hip",
    "thigh_l",
    "thigh_r",
    "calf_l",
    "calf_r",
]


def _compute_deltas(
    latest: models.Measurement | None,
    previous: models.Measurement | None,
) -> schemas.MeasurementDeltas:
    """Diferença campo a campo (latest - previous); None quando indefinido."""
    deltas: dict[str, float | None] = {}
    for field in _DELTA_FIELDS:
        if latest is None or previous is None:
            deltas[field] = None
            continue
        cur = getattr(latest, field)
        prev = getattr(previous, field)
        deltas[field] = None if cur is None or prev is None else round(cur - prev, 2)
    return schemas.MeasurementDeltas(**deltas)


@router.get("/dashboard", response_model=schemas.DashboardResponse)
def dashboard(db: Session = Depends(get_db)):
    """Dados consolidados para popular a tela inicial."""
    # Dois registros mais recentes (data desc; desempate por id desc).
    recent = db.scalars(
        select(models.Measurement)
        .order_by(models.Measurement.date.desc(), models.Measurement.id.desc())
        .limit(2)
    ).all()

    latest = recent[0] if len(recent) >= 1 else None
    previous = recent[1] if len(recent) >= 2 else None

    active_diet = db.scalar(
        select(models.Diet).where(models.Diet.is_active.is_(True))
    )

    return schemas.DashboardResponse(
        latest=latest,
        previous=previous,
        deltas=_compute_deltas(latest, previous),
        active_diet=active_diet,
    )


@router.get("/history", response_model=list[schemas.HistoryPoint])
def history(db: Session = Depends(get_db)):
    """
    Série temporal (data crescente) de Peso, Gordura Corporal, Massa Magra e
    Cintura, cruzada com o nome da dieta vigente em cada época.
    """
    # LEFT OUTER JOIN preserva medições sem dieta vinculada.
    stmt = (
        select(
            models.Measurement.date,
            models.Measurement.weight,
            models.Measurement.body_fat_percentage,
            models.Measurement.lean_mass_kg,
            models.Measurement.waist,
            models.Diet.name.label("diet_name"),
        )
        .join(models.Diet, models.Measurement.diet_id == models.Diet.id, isouter=True)
        .order_by(models.Measurement.date.asc(), models.Measurement.id.asc())
    )

    rows = db.execute(stmt).all()
    return [
        schemas.HistoryPoint(
            date=r.date,
            weight=r.weight,
            body_fat_percentage=r.body_fat_percentage,
            lean_mass_kg=r.lean_mass_kg,
            waist=r.waist,
            diet_name=r.diet_name,
        )
        for r in rows
    ]
