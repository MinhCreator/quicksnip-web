# src/my_package/core/models.py — pure domain logic, no I/O
@dataclass(frozen=True)
class TradeSignal:
    symbol: str
    direction: float  # -1.0 to 1.0
    strength: float  # 0.0 to 1.0
    strategy: str
    timestamp: str

    def __post_init__(self):
        if not -1 <= self.direction <= 1:
            raise ValueError(f"direction must be in [-1, 1], got {self.direction}")
        if not 0 <= self.strength <= 1:
            raise ValueError(f"strength must be in [0, 1], got {self.strength}")

    @property
    def is_buy_signal(self) -> bool:
        return self.direction > 0.3


# src/my_package/adapters/database.py — I/O boundary
class UserRepository:
    def __init__(self, connection_string: str):
        self.conn_string = connection_string

    async def get_by_id(self, user_id: str) -> dict | None:
        # Database query
        ...


# src/my_package/services/pipeline.py — orchestration
class TradingPipeline:
    def __init__(self, repository: UserRepository):
        self.repo = repository

    async def process_signal(self, signal: TradeSignal) -> None:
        user = await self.repo.get_by_id("123")
        if signal.is_buy_signal and user:
            # Execute trade
            ...
