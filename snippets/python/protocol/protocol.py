from typing import Protocol, runtime_checkable


@runtime_checkable
class DataFetcher(Protocol):
    def fetch(self, url: str) -> dict[str, Any]: ...

    async def fetch_async(self, url: str) -> dict[str, Any]: ...


class HTTPClient:
    def fetch(self, url: str) -> dict[str, Any]:
        # Implementation
        return {"data": "response"}

    async def fetch_async(self, url: str) -> dict[str, Any]:
        # Async implementation
        return {"data": "response"}


# HTTPClient satisfies DataFetcher protocol implicitly
def get_data(fetcher: DataFetcher, url: str) -> dict[str, Any]:
    return fetcher.fetch(url)


client = HTTPClient()
result = get_data(client, "https://api.example.com")
