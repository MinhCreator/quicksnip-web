async def fetch_with_concurrency_limit(urls: list[str], max_concurrent: int = 5) -> list[dict]:
    """Limit concurrent requests with a semaphore."""
    sem = asyncio.Semaphore(max_concurrent)

    async def fetch_one(url: str) -> dict:
        async with sem:
            # Simulate HTTP request
            await asyncio.sleep(0.5)
            return {"url": url, "status": 200}

    tasks = [fetch_one(url) for url in urls]
    return await asyncio.gather(*tasks)
