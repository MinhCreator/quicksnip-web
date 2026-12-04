# app/services/user_service.py
from app.repositories.user_repository import UserRepository
from app.schemas.user import UserCreate
from app.security import hash_password


class UserService:
    def __init__(self, repo: UserRepository):
        self.repo = repo

    async def create_user(self, data: UserCreate) -> User:
        existing = await self.repo.get_by_email(data.email)
        if existing:
            raise HTTPException(status_code=409, detail="Email already registered")

        return await self.repo.create(
            email=data.email,
            name=data.name,
            hashed_password=hash_password(data.password),
        )

    async def get_user(self, user_id: str) -> User:
        user = await self.repo.get_by_id(user_id)
        if not user:
            raise HTTPException(status_code=404, detail="User not found")
        return user

    async def list_users(self, skip: int = 0, limit: int = 100) -> tuple:
        return await self.repo.list(skip=skip, limit=limit)

    async def update_user(self, user_id: str, data: dict) -> User:
        user = await self.repo.update(user_id, **data)
        if not user:
            raise HTTPException(status_code=404, detail="User not found")
        return user

    async def delete_user(self, user_id: str) -> None:
        deleted = await self.repo.delete(user_id)
        if not deleted:
            raise HTTPException(status_code=404, detail="User not found")
