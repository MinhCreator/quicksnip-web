from typing import Protocol


class EmailService(Protocol):
    def send(self, to: str, subject: str, body: str) -> None: ...


class SmtpEmailService:
    def send(self, to: str, subject: str, body: str) -> None:
        print(f"Sending email to {to}: {subject}")


class UserService:
    def __init__(self, email_service: EmailService):
        self.email_service = email_service

    def register_user(self, email: str, name: str) -> None:
        # Business logic
        self.email_service.send(email, "Welcome!", f"Hi {name}!")


# Production
service = UserService(SmtpEmailService())

# Test
from unittest.mock import Mock
mock_email = Mock()
test_service = UserService(mock_email)
