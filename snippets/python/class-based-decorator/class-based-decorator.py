class CountCalls:
    """Decorator class that counts function calls."""

    def __init__(self, func: Callable) -> None:
        self.func = func
        self.count = 0

    def __call__(self, *args: Any, **kwargs: Any) -> Any:
        self.count += 1
        print(f"{self.func.__name__} called {self.count} times")
        return self.func(*args, **kwargs)


@CountCalls
def hello(name: str) -> str:
    return f"Hello, {name}!"
