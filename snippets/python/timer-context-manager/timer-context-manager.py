import time
from contextlib import contextmanager


@contextmanager
def timer(name: str = "operation"):
    """Context manager that logs execution time."""
    start = time.perf_counter()
    try:
        yield
    finally:
        elapsed = (time.perf_counter() - start) * 1000
        print(f"{name} took {elapsed:.2f}ms")
