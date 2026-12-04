# Works with any async framework using similar patterns
class DatabaseSession:
    def __init__(self, connection_string: str):
        self.connection_string = connection_string

    async def query(self, sql: str) -> list[dict]:
        return []


class ServiceProvider:
    def __init__(self):
        self._instances: dict = {}

    def get(self, cls, **kwargs):
        if cls not in self._instances:
            self._instances[cls] = cls(**kwargs)
        return self._instances[cls]


provider = ServiceProvider()
db = provider.get(DatabaseSession, connection_string="postgresql://...")
