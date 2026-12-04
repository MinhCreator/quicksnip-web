import pytest


@pytest.mark.asyncio
async def test_fetch_user() -> None:
    """Test async function."""
    user = await fetch_user("123")
    assert user["id"] == "123"
    assert user["name"] == "Alice"
