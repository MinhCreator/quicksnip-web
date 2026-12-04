# app/routers/health.py
from fastapi import APIRouter

router = APIRouter()


@router.get("/health")
async def health_check():
    return {"status": "ok", "version": "1.0.0"}


@router.get("/health/ready")
async def readiness():
    # Add DB connection check
    return {"status": "ready"}
