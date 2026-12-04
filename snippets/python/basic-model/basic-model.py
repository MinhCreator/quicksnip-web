from pydantic import BaseModel, EmailStr, Field, field_validator
from uuid import UUID, uuid4
from datetime import datetime


class UserCreate(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    email: EmailStr
    age: int = Field(ge=0, le=150)
    tags: list[str] = []

    @field_validator("name")
    @classmethod
    def name_must_be_capitalized(cls, v: str) -> str:
        if not v[0].isupper():
            raise ValueError("Name must start with uppercase")
        return v


class UserResponse(BaseModel):
    model_config = {"from_attributes": True}  # ORM mode

    id: UUID
    name: str
    email: str
    is_active: bool
    created_at: datetime


# Usage
user = UserCreate(name="Alice", email="alice@example.com", age=30)
print(user.model_dump_json())
# {"name": "Alice", "email": "alice@example.com", "age": 30, "tags": []}
