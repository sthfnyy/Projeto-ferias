"""configura estrutura inicial

Revision ID: 0f256d0ba0a1
Revises:
Create Date: 2026-07-20 11:11:37.672611

"""

from collections.abc import Sequence

# revision identifiers, used by Alembic.
revision: str = "0f256d0ba0a1"
down_revision: str | Sequence[str] | None = None
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    """Upgrade schema."""
    pass


def downgrade() -> None:
    """Downgrade schema."""
    pass
