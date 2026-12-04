async def fetch_with_timeout(url: str, timeout: float = 5.0) -> dict:
    """Fetch with a timeout."""
    try:
        async with asyncio.timeout(timeout):  # Python 3.11+
            await asyncio.sleep(10)
            return {"data": "response"}
    except TimeoutError:
        raise TimeoutError(f"Request to {url} timed out after {timeout}s")
