from fastapi import APIRouter, HTTPException, status, Form, File, UploadFile
from typing import Optional
from pydantic import BaseModel, Field, validator
from app.models.service_request import ServiceRequest
from app.services.email_service import send_service_request_email
from app.database.session import SessionLocal
import os
from datetime import datetime

router = APIRouter()

class ServiceRequestCreate(BaseModel):
    first_name: str = Field(..., min_length=1, max_length=100)
    last_name: str = Field(..., min_length=1, max_length=100)
    phone: str = Field(..., min_length=1, max_length=20)
    city: str = Field(..., min_length=1, max_length=100)
    area: int = Field(..., ge=0)
    project_address: str = Field(..., min_length=1, max_length=500)
    project_location: str = Field(..., min_length=1, max_length=500)
    project_description: str = Field(..., min_length=1, max_length=2000)
    
    @validator('phone')
    def validate_phone(cls, v):
        # Remove non-digit characters
        phone_digits = ''.join(filter(str.isdigit, v))
        if len(phone_digits) < 10:
            raise ValueError('Phone number must be at least 10 digits')
        return v
    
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
    created_at: datetime
    
    class Config:
        from_attributes = True

def validate_image_file(file: UploadFile) -> tuple[bool, str]:
    # Check file size
    if file.size > 10 * 1024 * 1024:  # 10 MB
        return False, "Image file too large (max 10MB)"
    
    # Check file type
    valid_types = ['image/jpeg', 'image/png', 'image/webp']
    if file.content_type not in valid_types:
        return False, "Invalid image type. Only JPEG, PNG and WEBP are allowed."
    
    return True, ""

def save_uploaded_image(file: UploadFile) -> str:
    # Create uploads directory if it doesn't exist
    upload_dir = "uploads/service-requests"
    os.makedirs(upload_dir, exist_ok=True)
    
    # Generate unique filename
    import uuid
    ext = file.filename.split('.')[-1]
    filename = f"{uuid.uuid4()}.{ext}"
    filepath = os.path.join(upload_dir, filename)
    
    # Save file
    with open(filepath, "wb") as buffer:
        content = file.file.read()
        buffer.write(content)
    
    return filepath

@router.post("/", response_model=ServiceRequestResponse, status_code=status.HTTP_201_CREATED)
async def create_service_request(
    first_name: str = Form(...),
    last_name: str = Form(...),
    phone: str = Form(...),
    city: str = Form(...),
    area: int = Form(...),
    project_address: str = Form(...),
    project_location: str = Form(...),
    project_description: str = Form(...),
    image: Optional[UploadFile] = File(None)
):
    # Validate form data
    try:
        service_request_data = ServiceRequestCreate(
            first_name=first_name,
            last_name=last_name,
            phone=phone,
            city=city,
            area=area,
            project_address=project_address,
            project_location=project_location,
            project_description=project_description
        )
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))
    
    # Validate image if provided
    image_path = None
    if image:
        is_valid, error_message = validate_image_file(image)
        if not is_valid:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=error_message)
        
        try:
            image_path = save_uploaded_image(image)
        except Exception as e:
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Failed to save image")
    
    # Create service request in database
    db = SessionLocal()
    try:
        service_request = ServiceRequest(
            first_name=service_request_data.first_name,
            last_name=service_request_data.last_name,
            phone=service_request_data.phone,
            city=service_request_data.city,
            area=service_request_data.area,
            project_address=service_request_data.project_address,
            project_location=service_request_data.project_location,
            project_description=service_request_data.project_description,
            image_path=image_path
        )
        
        db.add(service_request)
        db.commit()
        db.refresh(service_request)
        
        # Send email notification
        try:
            send_service_request_email(service_request, image_path)
        except Exception as e:
            # Log error but don't fail the request - email failure is not critical
            print(f"Failed to send email: {e}")
        
        return service_request
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Failed to create service request")
    finally:
        db.close()
