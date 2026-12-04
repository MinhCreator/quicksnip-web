def retry(max_attempts: int = 3, delay: float = 1.0):
    """Retry a function on failure with exponential backoff."""

    def decorator(func: Callable[P, R]) -> Callable[P, R]:
        @wraps(func)
        def wrapper(*args: P.args, **kwargs: P.kwargs) -> R:
            last_exception = None
            for attempt in range(1, max_attempts + 1):
                try:
                    return func(*args, **kwargs)
                except Exception as exc:
                    last_exception = exc
                    if attempt < max_attempts:
                        sleep_time = delay * (2 ** (attempt - 1))
                        print(f"Attempt {attempt} failed. Retrying in {sleep_time:.1f}s...")
                        time.sleep(sleep_time)
            raise last_exception  # type: ignore

        return wrapper

    return decorator


@retry(max_attempts=3, delay=0.5)
def fetch_data(url: str) -> dict:
    # Simulate flaky network call
    ...
