from dataclasses import dataclass, field
from typing import Optional


@dataclass
class User:
    name: str
    email: str
    age: Optional[int] = None
    tags: list[str] = field(default_factory=list)


# Usage
user = User(name="Alice", email="alice@example.com", tags=["admin"])
print(user)  # User(name='Alice', email='alice@example.com', age=None, tags=['admin'])
