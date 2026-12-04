import json
from dataclasses import dataclass, asdict
from typing import Any


@dataclass
class Event:
    id: str
    type: str
    payload: dict[str, Any]
    timestamp: str

    def to_json(self) -> str:
        return json.dumps(asdict(self))

    @classmethod
    def from_json(cls, data: str) -> "Event":
        return cls(**json.loads(data))
