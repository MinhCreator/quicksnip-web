# app/dependencies.py (extended)
from app.repositories.user_repository import UserRepository
from app.services.user_service import UserService
from app.services.auth_service import AuthService


def get_user_repository(db: DBSession) -> UserRepository:
    return UserRepository(db)


def get_user_service(repo: UserRepository = Depends(get_user_repository)) -> UserService:
    return UserService(repo)


def get_auth_service(repo: UserRepository = Depends(get_user_repository)) -> AuthService:
    return AuthService(repo)


UserServiceDI = Annotated[UserService, Depends(get_user_service)]
AuthServiceDI = Annotated[AuthService, Depends(get_auth_service)]


# Usage:
# @router.get("/users/me")
# async def get_me(
#     service: UserServiceDI,
#     current_user: CurrentUser,
# ):
#     return await service.get_user(str(current_user.id))
