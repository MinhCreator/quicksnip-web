import time
from functools import wraps
from threading import Lock


def ttl_cache(seconds: int = 60):
    """Decorator that caches results for a given TTL."""

    def decorator(func):
        cache = {}
        lock = Lock()

        @wraps(func)
        def wrapper(*args, **kwargs):
            key = str((args, frozenset(kwargs.items())))
            with lock:
                if key in cache:
                    result, timestamp = cache[key]
                    if time.time() - timestamp < seconds:
                        return result
                result = func(*args, **kwargs)
                cache[key] = (result, time.time())
                return result

        return wrapper

    return decorator


@ttl_cache(seconds=30)
def get_expensive_data() -> list[dict]:
    """Fetches data that changes infrequently."""
    ...
