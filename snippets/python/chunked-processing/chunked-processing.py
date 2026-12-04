from typing import Iterator, TypeVar

T = TypeVar("T")


def chunks(items: list[T], chunk_size: int) -> Iterator[list[T]]:
    """Yield successive chunks from a list."""
    for i in range(0, len(items), chunk_size):
        yield items[i : i + chunk_size]


# Usage
for batch in chunks(all_users, batch_size=100):
    process_batch(batch)
