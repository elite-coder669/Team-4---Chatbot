from celery import Celery
from .config import REDIS_URL

celery_app = Celery(
    "model_worker",
    broker=REDIS_URL,
    backend=REDIS_URL,
    include=["api.tasks"]
)

# Keep the worker lightweight, configure some basic defaults
celery_app.conf.update(
    task_serializer="json",
    accept_content=["json"],
    result_serializer="json",
    timezone="UTC",
    enable_utc=True,
    # Make sure we don't prefetch too many heavy GPU tasks
    worker_prefetch_multiplier=1,
)
