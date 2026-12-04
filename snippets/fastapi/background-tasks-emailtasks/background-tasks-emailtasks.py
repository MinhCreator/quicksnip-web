# app/workers/tasks/email_tasks.py
from app.workers.celery_app import celery_app


@celery_app.task(bind=True, max_retries=3, default_retry_delay=60)
def send_welcome_email_task(self, email: str, name: str):
    try:
        # Send email logic
        print(f"Sending welcome email to {name} <{email}>")
        return True
    except Exception as exc:
        raise self.retry(exc=exc)
