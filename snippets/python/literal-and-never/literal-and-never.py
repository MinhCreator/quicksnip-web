from typing import Literal, Never, assert_never
from enum import Enum


class Status(Enum):
    PENDING = "pending"
    ACTIVE = "active"
    CANCELLED = "cancelled"


def handle_status(status: Literal["pending", "active", "cancelled"]) -> str:
    match status:
        case "pending":
            return "Waiting"
        case "active":
            return "Running"
        case "cancelled":
            return "Stopped"
        # Type checker ensures all cases are handled


def assert_exhaustive(value: Never) -> None:
    """Helper to ensure all enum cases are handled."""
    assert_never(value)
