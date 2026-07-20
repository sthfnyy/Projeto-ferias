import uuid

from fastapi.testclient import TestClient
from sqlalchemy import delete, select

from app.core.database import SessionLocal
from app.core.security import verify_password
from app.main import app
from app.models import User

client = TestClient(app)


def delete_test_user(email: str) -> None:
    with SessionLocal() as session:
        session.execute(delete(User).where(User.email == email))
        session.commit()


def test_register_user_successfully() -> None:
    email = f"teste-{uuid.uuid4().hex}@example.com"
    password = "Vitality123"

    try:
        response = client.post(
            "/api/v1/auth/register",
            json={
                "name": "Usuária Teste",
                "email": email,
                "password": password,
                "password_confirmation": password,
                "terms_accepted": True,
            },
        )

        assert response.status_code == 201

        response_data = response.json()

        assert response_data["name"] == "Usuária Teste"
        assert response_data["email"] == email
        assert response_data["profile_completed"] is False
        assert response_data["is_active"] is True

        assert "password" not in response_data
        assert "password_confirmation" not in response_data
        assert "password_hash" not in response_data

        with SessionLocal() as session:
            statement = select(User).where(User.email == email)
            user = session.scalar(statement)

            assert user is not None
            assert user.password_hash != password
            assert verify_password(password, user.password_hash)
    finally:
        delete_test_user(email)


def test_register_rejects_duplicate_email() -> None:
    email = f"duplicado-{uuid.uuid4().hex}@example.com"
    payload = {
        "name": "Usuária Duplicada",
        "email": email,
        "password": "Vitality123",
        "password_confirmation": "Vitality123",
        "terms_accepted": True,
    }

    try:
        first_response = client.post(
            "/api/v1/auth/register",
            json=payload,
        )
        second_response = client.post(
            "/api/v1/auth/register",
            json=payload,
        )

        assert first_response.status_code == 201
        assert second_response.status_code == 409
        assert second_response.json() == {
            "detail": "Já existe uma conta cadastrada com este e-mail."
        }
    finally:
        delete_test_user(email)


def test_register_rejects_invalid_data() -> None:
    response = client.post(
        "/api/v1/auth/register",
        json={
            "name": "A",
            "email": "email-invalido",
            "password": "123",
            "password_confirmation": "456",
            "terms_accepted": False,
        },
    )

    assert response.status_code == 422
