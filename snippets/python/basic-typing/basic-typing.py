from __future__ import annotations

from collections.abc import Sequence
from typing import TypeVar, Generic, Optional, Union, Any


# Python 3.10+ built-in types
name: str = "Alice"
count: int = 42
price: float = 19.99
is_active: bool = True
tags: list[str] = ["python", "api"]
metadata: dict[str, Any] = {"version": 1}
coordinates: tuple[float, float] = (40.7128, -74.0060)
unique_ids: set[int] = {1, 2, 3}
maybe_value: Optional[int] = None  # Python 3.10+: int | None


# Functions
def greet(name: str, greeting: str = "Hello") -> str:
    return f"{greeting}, {name}!"


# Union
def process_id(id: int | str) -> str:
    return str(id)


# TypeVar for generics
T = TypeVar("T")


def first(items: Sequence[T]) -> T | None:
    return items[0] if items else None
