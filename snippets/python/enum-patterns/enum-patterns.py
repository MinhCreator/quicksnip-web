from enum import Enum, auto, StrEnum


class Status(StrEnum):
    PENDING = "pending"
    ACTIVE = "active"
    CANCELLED = "cancelled"


class Role(Enum):
    USER = auto()
    ADMIN = auto()
    MANAGER = auto()

    @property
    def permissions(self) -> list[str]:
        return {
            Role.USER: ["read"],
            Role.MANAGER: ["read", "write"],
            Role.ADMIN: ["read", "write", "delete", "manage"],
        }[self]


# Usage
role = Role.ADMIN
print(role.permissions)  # ['read', 'write', 'delete', 'manage']
print(Status.ACTIVE.value)  # 'active'
