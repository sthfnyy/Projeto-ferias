from datetime import datetime
from typing import Self
from uuid import UUID

from pydantic import (
    BaseModel,
    ConfigDict,
    EmailStr,
    Field,
    field_validator,
    model_validator,
)


class UserCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    password_confirmation: str = Field(min_length=8, max_length=128)
    terms_accepted: bool

    @field_validator("name")
    @classmethod
    def normalize_name(cls, value: str) -> str:
        normalized_name = " ".join(value.split())

        if len(normalized_name) < 2:
            raise ValueError("O nome deve possuir pelo menos 2 caracteres.")

        return normalized_name

    @field_validator("password")
    @classmethod
    def validate_password_strength(cls, value: str) -> str:
        if not any(character.islower() for character in value):
            raise ValueError("A senha deve possuir uma letra minúscula.")

        if not any(character.isupper() for character in value):
            raise ValueError("A senha deve possuir uma letra maiúscula.")

        if not any(character.isdigit() for character in value):
            raise ValueError("A senha deve possuir um número.")

        return value

    @model_validator(mode="after")
    def validate_registration(self) -> Self:
        if self.password != self.password_confirmation:
            raise ValueError("A confirmação da senha não corresponde à senha.")

        if not self.terms_accepted:
            raise ValueError(
                "É necessário aceitar os termos e a política de privacidade."
            )

        return self


class UserResponse(BaseModel):
    id: UUID
    name: str
    email: EmailStr
    profile_completed: bool
    is_active: bool
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
