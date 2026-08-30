from fastapi import FastAPI
from app.api import api_router
from app.core.config import settings

app = FastAPI(
    title=settings.app_name,
    openapi_url="/openapi.json",
    docs_url="/docs",
    redoc_url="/redoc"
)

app.include_router(api_router)

@app.get("/")
async def root():
    return {"message": "Welcome to Samir Decor Art API"}
