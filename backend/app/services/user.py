from datetime import UTC, datetime

from sqlalchemy.exc import IntegrityError, SQLAlchemyError
from sqlalchemy.orm import Session

from app.core.exceptions import EmailAlreadyExistsError
from app.core.security import hash_password
from app.models import User
from app.repositories.user import UserRepository
from app.schemas.user import UserCreate


class UserService:
    def __init__(self, session: Session) -> None:
        self.session = session
        self.repository = UserRepository(session)

    def create_user(self, data: UserCreate) -> User:
        normalized_email = str(data.email).strip().lower()

        if self.repository.get_by_email(normalized_email) is not None:
            raise EmailAlreadyExistsError

        user = User(
            name=data.name,
            email=normalized_email,
            password_hash=hash_password(data.password),
            terms_accepted_at=datetime.now(UTC),
        )

        try:
            self.repository.add(user)
            self.session.commit()
            self.session.refresh(user)
        except IntegrityError as error:
            self.session.rollback()
            raise EmailAlreadyExistsError from error
        except SQLAlchemyError:
            self.session.rollback()
            raise

        return user
