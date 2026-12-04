from typing import Generator


def read_large_file(filepath: str) -> Generator[str, None, None]:
    """Read a file line by line without loading it into memory."""
    with open(filepath, "r") as f:
        for line in f:
            yield line.strip()


def fibonacci() -> Generator[int, None, None]:
    """Infinite fibonacci sequence generator."""
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b
