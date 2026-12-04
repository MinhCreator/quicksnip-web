from functools import lru_cache


@lru_cache(maxsize=128)
def expensive_computation(n: int) -> int:
    """Cache results of expensive function calls."""
    return sum(range(n)) ** 2
