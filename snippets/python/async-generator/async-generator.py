from typing import AsyncGenerator


async def paginate_results(page_size: int = 100) -> AsyncGenerator[list[dict], None]:
    """Async generator for paginated API results."""
    page = 1
    while True:
        results = await fetch_page(page, page_size)
        if not results:
            return
        yield results
        page += 1


async def process_all():
    async for batch in paginate_results():
        process_batch(batch)
