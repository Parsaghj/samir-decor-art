from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel, Field, validator
from typing import Optional
import re
from app.models.service_request import ServiceRequest
from app.database.session import SessionLocal

router = APIRouter()

class ServiceRequestCreate(BaseModel):
    first_name: str = Field(..., min_length=1, max_length=100)
    last_name: str = Field(..., min_length=1, max_length=100)
    phone: str = Field(..., min_length=1, max_length=50)
    city: str = Field(..., min_length=1, max_length=100)
    area: int = Field(..., gt=0)
    project_address: str = Field(..., min_length=1, max_length=500)
    project_location: str = Field(..., min_length=1, max_length=200)
    project_description: str = Field(..., min_length=1, max_length=2000)

    @validator('phone')
    def validate_phone(cls, v):
        # Allow common phone number formats including Persian digits
        if not re.match(r'^[\d\s\-\+\(\)]+$', v):
            raise ValueError('Invalid phone number format')
        return v.strip()

    @validator('first_name', 'last_name', 'city', 'project_address', 'project_location', 'project_description')
    def trim_whitespace(cls, v):
        return v.strip()

class ServiceRequestResponse(BaseModel):
    id: int
    first_name: str
    last_name: str
    phone: str
    city: str
    area: int
    project_address: str
    project_location: str
    project_description: str
    image_path: Optional[str]
    created_at: str

    class Config:
        from_attributes = True

@router.post("/service-requests", response_model=ServiceRequestResponse, status_code=status.HTTP_201_CREATED)
async def create_service_request(request: ServiceRequestCreate):
    db = SessionLocal()
    try:
        db_request = ServiceRequest(**request.model_dump())
        db.add(db_request)
        db.commit()
        db.refresh(db_request)
        return db_request
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail="Failed to create service request")
    finally:
        db.close()
