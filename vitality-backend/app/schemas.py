"""
Schemas Pydantic (v2) — contratos de entrada e saída da API.

Convenções:
  - *Create  -> corpo de requisições POST.
  - *Out     -> serialização de respostas (from_attributes=True).
"""
from __future__ import annotations

import datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict, Field


# --------------------------------------------------------------------------- #
# Diets
# --------------------------------------------------------------------------- #
class DietBase(BaseModel):
    name: str = Field(..., max_length=120)
    description_markdown: Optional[str] = None
    start_date: datetime.date
    end_date: Optional[datetime.date] = None
    daily_calories: int = Field(..., ge=0)
    macro_protein: int = Field(..., ge=0)
    macro_carb: int = Field(..., ge=0)
    macro_fat: int = Field(..., ge=0)


class DietCreate(DietBase):
    # Permite já criar a dieta como ativa; default False.
    is_active: bool = False


class DietOut(DietBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
    is_active: bool


# --------------------------------------------------------------------------- #
# Measurements
# --------------------------------------------------------------------------- #
class MeasurementBase(BaseModel):
    date: datetime.date
    weight: float = Field(..., gt=0)
    body_fat_percentage: Optional[float] = Field(None, ge=0, le=100)
    lean_mass_kg: Optional[float] = Field(None, ge=0)

    # Circunferências (cm)
    neck: Optional[float] = None
    shoulder: Optional[float] = None
    thorax: Optional[float] = None
    biceps_l: Optional[float] = None
    biceps_r: Optional[float] = None
    waist: Optional[float] = None
    abdomen: Optional[float] = None
    hip: Optional[float] = None
    thigh_l: Optional[float] = None
    thigh_r: Optional[float] = None
    calf_l: Optional[float] = None
    calf_r: Optional[float] = None


class MeasurementCreate(MeasurementBase):
    # Opcional: se omitido, o backend vincula automaticamente à dieta ativa.
    diet_id: Optional[int] = None


class MeasurementOut(MeasurementBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
    diet_id: Optional[int] = None


# --------------------------------------------------------------------------- #
# Analytics
# --------------------------------------------------------------------------- #
class MeasurementDeltas(BaseModel):
    """Variações do último registro em relação ao imediatamente anterior."""
    weight: Optional[float] = None
    body_fat_percentage: Optional[float] = None
    lean_mass_kg: Optional[float] = None
    neck: Optional[float] = None
    shoulder: Optional[float] = None
    thorax: Optional[float] = None
    biceps_l: Optional[float] = None
    biceps_r: Optional[float] = None
    waist: Optional[float] = None
    abdomen: Optional[float] = None
    hip: Optional[float] = None
    thigh_l: Optional[float] = None
    thigh_r: Optional[float] = None
    calf_l: Optional[float] = None
    calf_r: Optional[float] = None


class DashboardResponse(BaseModel):
    latest: Optional[MeasurementOut] = None
    previous: Optional[MeasurementOut] = None
    deltas: MeasurementDeltas = Field(default_factory=MeasurementDeltas)
    active_diet: Optional[DietOut] = None


class HistoryPoint(BaseModel):
    """Ponto da série temporal para os gráficos da Home."""
    date: datetime.date
    weight: Optional[float] = None
    body_fat_percentage: Optional[float] = None
    lean_mass_kg: Optional[float] = None
    waist: Optional[float] = None
    diet_name: Optional[str] = None


# --------------------------------------------------------------------------- #
# Config
# --------------------------------------------------------------------------- #
class ConfigOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    key: str
    value: str


class ConfigUpsert(BaseModel):
    value: str
