from fastapi import APIRouter, HTTPException, status

from app.api.dependencies.database import DatabaseSession
from app.core.exceptions import EmailAlreadyExistsError
from app.schemas.user import UserCreate, UserResponse
from app.services.user import UserService

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"],
)


@router.post(
    "/register",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Cadastrar um novo usuário",
)
def register_user(
    data: UserCreate,
    session: DatabaseSession,
) -> UserResponse:
    service = UserService(session)

    try:
        user = service.create_user(data)
    except EmailAlreadyExistsError as error:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=str(error),
        ) from error

    return UserResponse.model_validate(user)
