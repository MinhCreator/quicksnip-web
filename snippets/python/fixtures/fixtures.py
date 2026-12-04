import pytest
from unittest.mock import Mock, AsyncMock, patch


# Basic fixture
@pytest.fixture
def user_data() -> dict:
    return {"id": "123", "name": "Alice", "email": "alice@example.com"}


# Fixture with teardown
@pytest.fixture
def database():
    db = create_test_database()
    yield db
    db.drop()


# Async fixture
@pytest_asyncio.fixture
async def async_client():
    client = AsyncClient()
    yield client
    await client.aclose()


# Fixture with mock
@pytest.fixture
def mock_email_service():
    service = Mock()
    service.send.return_value = True
    return service
