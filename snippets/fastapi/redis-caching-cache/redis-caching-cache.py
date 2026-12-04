# app/integrations/cache.py
import json
from functools import wraps
from typing import Optional, Any
import redis.asyncio as redis
from app.config import get_settings

settings = get_settings()

class Cache:
    def __init__(self):
        self.client: Optional[redis.Redis] = None

    async def init(self):
        if settings.REDIS_URL:
            self.client = redis.from_url(settings.REDIS_URL, decode_responses=True)

    async def get(self, key: str) -> Any:
        if not self.client:
            return None
        value = await self.client.get(key)
        return json.loads(value) if value else None

    async def set(self, key: str, value: Any, ttl: int = 300):
        if not self.client:
            return
        await self.client.setex(key, ttl, json.dumps(value))

    async def delete(self, key: str):
        if self.client:
            await self.client.delete(key)


cache = Cache()


def cached(ttl: int = 300):
    def decorator(func):
        @wraps(func)
        async def wrapper(*args, **kwargs):
            # Build a cache key from function name and args
            key = f"{func.__name__}:{hash(frozenset(kwargs.items()))}"
            cached_result = await cache.get(key)
            if cached_result is not None:
                return cached_result

            result = await func(*args, **kwargs)
            await cache.set(key, result, ttl)
            return result
        return wrapper
    return decorator


# Usage:
# @router.get("/products")
# @cached(ttl=60)
# async def list_products(db: DBSession):
#     ...
