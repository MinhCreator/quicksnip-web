# app/services/auth_service.py
from app.repositories.user_repository import UserRepository
from app.security import verify_password, create_access_token, create_refresh_token, decode_access_token
from app.config import get_settings


class AuthService:
    def __init__(self, repo: UserRepository):
        self.repo = repo

    async def login(self, email: str, password: str) -> dict:
        user = await self.repo.get_by_email(email)
        if not user or not verify_password(password, user.hashed_password):
            raise HTTPException(status_code=401, detail="Invalid credentials")

        return {
            "access_token": create_access_token({"sub": str(user.id), "role": user.role}),
            "refresh_token": create_refresh_token({"sub": str(user.id)}),
            "token_type": "bearer",
        }

    async def refresh_token(self, refresh_token: str) -> dict:
        payload = decode_access_token(refresh_token)
        if payload is None:
            raise HTTPException(status_code=401, detail="Invalid refresh token")

        user = await self.repo.get_by_id(payload.get("sub"))
        if not user:
            raise HTTPException(status_code=401, detail="User not found")

        return {
            "access_token": create_access_token({"sub": str(user.id), "role": user.role}),
            "token_type": "bearer",
        }
