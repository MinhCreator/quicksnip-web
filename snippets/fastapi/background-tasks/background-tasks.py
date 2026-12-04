# Using FastAPI's built-in BackgroundTasks (lightweight)
from fastapi import BackgroundTasks


def send_welcome_email(email: str):
    # Simulate email sending
    import time
    time.sleep(2)
    print(f"Welcome email sent to {email}")


@router.post("/register", status_code=201)
async def register(
    data: UserCreate,
    db: DBSession,
    background_tasks: BackgroundTasks,
):
    repo = UserRepository(db)
    service = UserService(repo)
    user = await service.create_user(data)

    background_tasks.add_task(send_welcome_email, user.email)
    return user


# Using Celery (heavy tasks)
# app/workers/celery_app.py
from celery import Celery
from app.config import get_settings

settings = get_settings()

celery_app = Celery(
    "worker",
    broker=settings.REDIS_URL,
    backend=settings.REDIS_URL,
)

celery_app.conf.task_routes = {"app.workers.tasks.*": {"queue": "default"}}
