from contextlib import contextmanager
from typing import Generator


@contextmanager
def database_transaction(db) -> Generator[None, None, None]:
    """Context manager for database transactions."""
    try:
        yield
        db.commit()
    except Exception:
        db.rollback()
        raise
