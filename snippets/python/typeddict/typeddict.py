from typing import TypedDict


class UserDict(TypedDict):
    id: str
    name: str
    email: str
    age: int | None


def create_user(data: UserDict) -> UserDict:
    return {"id": "123", "name": data["name"], "email": data["email"], "age": data.get("age")}
