from fastapi import APIRouter
from app.api.routes.health import router as health_router
from app.api.routes.service_requests import router as service_requests_router

api_router = APIRouter()
api_router.include_router(health_router, prefix="/api", tags=["health"])
api_router.include_router(service_requests_router, prefix="/api", tags=["service-requests"])
