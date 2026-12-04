@dataclass(slots=True)
class Config:
    host: str = "localhost"
    port: int = 8080
    debug: bool = False
