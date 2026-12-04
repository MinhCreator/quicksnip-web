# apps/users/services.py
from django.contrib.auth import get_user_model
from django.db import transaction
from integrations.email import EmailService

User = get_user_model()


class UserService:
    def __init__(self, email_service: EmailService):
        self.email_service = email_service

    def register_user(self, email: str, password: str, username: str) -> User:
        with transaction.atomic():
            user = User.objects.create_user(
                email=email, password=password, username=username
            )
            # Side effects
            transaction.on_commit(
                lambda: self.email_service.send_welcome_email(user.email, user.username)
            )
        return user

    def verify_user(self, user: User) -> User:
        user.is_verified = True
        user.save()
        return user
