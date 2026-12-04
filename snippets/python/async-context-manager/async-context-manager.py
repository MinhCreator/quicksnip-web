from contextlib import asynccontextmanager


@asynccontextmanager
async def http_session():
    """Manage aiohttp session lifecycle."""
    import aiohttp

    session = aiohttp.ClientSession()
    try:
        yield session
    finally:
        await session.close()


async def fetch_data(url: str) -> dict:
    async with http_session() as session:
        async with session.get(url) as response:
            return await response.json()
