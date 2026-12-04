# app/routers/users.py
from fastapi import APIRouter, Depends, Query
from app.dependencies import DBSession, CurrentUser, require_role
from app.repositories.user_repository import UserRepository
from app.services.user_service import UserService
from app.schemas.user import UserResponse, UserUpdate, UserList

router = APIRouter()


@router.get("/me", response_model=UserResponse)
async def get_me(current_user: CurrentUser):
    return current_user


@router.get("/", response_model=UserList)
async def list_users(
    db: DBSession,
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
):
    repo = UserRepository(db)
    service = UserService(repo)
    items, total = await service.list_users(skip=(page - 1) * limit, limit=limit)
    return {
        "items": items,
        "total": total,
        "page": page,
        "limit": limit,
        "total_pages": -(-total // limit),  # ceil division
    }


@router.get("/{user_id}", response_model=UserResponse)
async def get_user(user_id: str, db: DBSession):
    repo = UserRepository(db)
    service = UserService(repo)
    return await service.get_user(user_id)


@router.patch("/{user_id}", response_model=UserResponse)
async def update_user(
    user_id: str,
    data: UserUpdate,
    db: DBSession,
    current_user: CurrentUser,
):
    repo = UserRepository(db)
    service = UserService(repo)
    return await service.update_user(user_id, data.model_dump(exclude_unset=True))


@router.delete("/{user_id}", status_code=204)
async def delete_user(
    user_id: str,
    db: DBSession,
    admin_user: CurrentUser = Depends(require_role("admin")),
):
    repo = UserRepository(db)
    service = UserService(repo)
    await service.delete_user(user_id)
