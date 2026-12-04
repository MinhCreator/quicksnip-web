# app/routers/auth.py
from fastapi import APIRouter, Depends, HTTPException, status
from app.dependencies import DBSession
from app.repositories.user_repository import UserRepository
from app.services.auth_service import AuthService
from app.schemas.auth import LoginRequest, TokenResponse, RefreshRequest
from app.schemas.user import UserCreate, UserResponse
from app.services.user_service import UserService
from app.security import hash_password

router = APIRouter()


@router.post("/register", response_model=UserResponse, status_code=201)
async def register(data: UserCreate, db: DBSession):
    repo = UserRepository(db)
    service = UserService(repo)
    return await service.create_user(data)


@router.post("/login", response_model=TokenResponse)
async def login(data: LoginRequest, db: DBSession):
    repo = UserRepository(db)
    service = AuthService(repo)
    return await service.login(data.email, data.password)


@router.post("/refresh", response_model=TokenResponse)
async def refresh(data: RefreshRequest, db: DBSession):
    repo = UserRepository(db)
    service = AuthService(repo)
    return await service.refresh_token(data.refresh_token)
