import logging

logger = logging.getLogger(__name__)


def log_request(method: str, path: str, status: int, duration: float) -> None:
    logger.info(
        "HTTP request",
        extra={
            "extra_fields": {
                "method": method,
                "path": path,
                "status": status,
                "duration_ms": round(duration * 1000, 2),
            }
        },
    )
