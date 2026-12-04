# app/middleware/rate_limit.py
from slowapi import Limiter
from slowapi.util import get_remote_address
from slowapi.middleware import SlowAPIMiddleware

limiter = Limiter(key_func=get_remote_address)

# In app factory:
# app.state.limiter = limiter
# app.add_middleware(SlowAPIMiddleware)


@router.get("/users")
@limiter.limit("100/minute")
async def list_users(request: Request, db: DBSession):
    # ...
    pass


@router.post("/auth/login")
@limiter.limit("10/minute")  # Stricter for auth endpoints
async def login(request: Request, data: LoginRequest, db: DBSession):
    # ...
    pass
