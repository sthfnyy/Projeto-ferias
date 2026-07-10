"""
Modelos ORM (mapeamento das tabelas do banco).

Tabelas:
  - diets         -> protocolos nutricionais (histórico completo).
  - measurements  -> pesagens / antropometria, vinculadas à dieta vigente.
  - config        -> pares chave/valor de configuração da aplicação.
"""
from __future__ import annotations

import datetime
from typing import Optional

from sqlalchemy import Boolean, Date, Float, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class Diet(Base):
    __tablename__ = "diets"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(120), nullable=False)
    description_markdown: Mapped[Optional[str]] = mapped_column(Text, nullable=True)

    start_date: Mapped[datetime.date] = mapped_column(Date, nullable=False)
    end_date: Mapped[Optional[datetime.date]] = mapped_column(Date, nullable=True)

    is_active: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)

    # Metas nutricionais
    daily_calories: Mapped[int] = mapped_column(Integer, nullable=False)
    macro_protein: Mapped[int] = mapped_column(Integer, nullable=False)
    macro_carb: Mapped[int] = mapped_column(Integer, nullable=False)
    macro_fat: Mapped[int] = mapped_column(Integer, nullable=False)

    # Uma dieta possui várias medições registradas sob ela.
    measurements: Mapped[list["Measurement"]] = relationship(
        back_populates="diet",
        cascade="save-update",
    )


class Measurement(Base):
    __tablename__ = "measurements"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    date: Mapped[datetime.date] = mapped_column(Date, nullable=False, index=True)

    diet_id: Mapped[Optional[int]] = mapped_column(
        ForeignKey("diets.id"), nullable=True, index=True
    )

    # Composição corporal
    weight: Mapped[float] = mapped_column(Float, nullable=False)
    body_fat_percentage: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    lean_mass_kg: Mapped[Optional[float]] = mapped_column(Float, nullable=True)

    # Medidas antropométricas (cm)
    neck: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    shoulder: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    thorax: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    biceps_l: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    biceps_r: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    waist: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    abdomen: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    hip: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    thigh_l: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    thigh_r: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    calf_l: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    calf_r: Mapped[Optional[float]] = mapped_column(Float, nullable=True)

    diet: Mapped[Optional["Diet"]] = relationship(back_populates="measurements")


class Config(Base):
    __tablename__ = "config"

    key: Mapped[str] = mapped_column(String(80), primary_key=True)
    value: Mapped[str] = mapped_column(String(500), nullable=False)
