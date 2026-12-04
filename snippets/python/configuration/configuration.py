import os
from functools import lru_cache
from pathlib import Path
from dotenv import load_dotenv

load_dotenv()


class Config:
    """Application configuration from environment variables."""

    def __init__(self) -> None:
        self.env: str = os.getenv("APP_ENV", "development")
        self.debug: bool = os.getenv("DEBUG", "false").lower() == "true"
        self.secret_key: str = os.getenv("SECRET_KEY", "")

        # Database
        self.database_url: str = os.getenv("DATABASE_URL", "sqlite:///app.db")
        self.db_pool_size: int = int(os.getenv("DB_POOL_SIZE", "5"))

        # Redis
        self.redis_url: str | None = os.getenv("REDIS_URL")

        # API
        self.api_prefix: str = "/api/v1"
        self.cors_origins: list[str] = os.getenv(
            "CORS_ORIGINS", "http://localhost:3000"
        ).split(",")

        # Paths
        self.base_dir: Path = Path(__file__).resolve().parent.parent
        self.log_dir: Path = self.base_dir / "logs"

    def validate(self) -> None:
        """Validate required configuration."""
        if not self.secret_key and self.env == "production":
            raise ValueError("SECRET_KEY is required in production")


@lru_cache
def get_config() -> Config:
    """Get cached config instance."""
    config = Config()
    config.validate()
    return config
