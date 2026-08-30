from fastapi import APIRouter, HTTPException, status, UploadFile, File, Form
from pydantic import BaseModel, Field, validator
from typing import Optional
import re
import os
import uuid
from PIL import Image
from app.models.service_request import ServiceRequest, EmailStatus
from app.database.session import SessionLocal, Base
from app.core.config import settings
from app.services.email_service import send_service_request_email
import logging
from sqlalchemy import func

router = APIRouter()

# Maximum file size: 10 MiB
MAX_FILE_SIZE = 10 * 1024 * 1024  # 10 MB in bytes

# Supported image formats
SUPPORTED_FORMATS = {'JPEG', 'PNG', 'WEBP'}

# Maximum image dimensions to prevent decompression bombs
MAX_IMAGE_WIDTH = 10000
MAX_IMAGE_HEIGHT = 10000
MAX_TOTAL_PIXELS = 80_000_000  # 80 million pixels

# Configure logging
logger = logging.getLogger(__name__)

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

def validate_image_file(file: UploadFile) -> tuple[bool, str]:
    """
    Validate uploaded image file and return (is_valid, error_message)
    """
    # Check file size
    if file.size > MAX_FILE_SIZE:
        return False, "Image is too large. Maximum size is 10 MB."
    
    # Check content type
    if not file.content_type or not file.content_type.startswith('image/'):
        return False, "Invalid image type."
    
    # Read the file to check actual format
    try:
        # Read first few bytes to determine format
        file_content = file.file.read()
        file.file.seek(0)  # Reset file pointer
        
        # Open with PIL to validate format and check if it's actually a valid image
        image = Image.open(file.file)
        
        # Check if the image format is supported
        if image.format not in SUPPORTED_FORMATS:
            return False, "Unsupported image type. Only JPEG, PNG, and WEBP are allowed."
        
        # Check dimensions to prevent decompression bombs
        width, height = image.size
        total_pixels = width * height
        
        if width > MAX_IMAGE_WIDTH or height > MAX_IMAGE_HEIGHT:
            return False, "Image dimensions are too large."
            
        if total_pixels > MAX_TOTAL_PIXELS:
            return False, "Image is too large in terms of pixel count."
        
        # Reset file pointer for further processing
        file.file.seek(0)
        
        return True, ""
    except Exception as e:
        return False, "Invalid image file."

def save_uploaded_image(file: UploadFile) -> str:
    """
    Save uploaded image to secure location and return relative path
    """
    # Create uploads directory if it doesn't exist
    upload_dir = os.path.join(settings.base_path, "uploads", "service-requests")
    os.makedirs(upload_dir, exist_ok=True)
    
    # Generate unique filename
    file_extension = file.filename.split('.')[-1].lower()
    if file_extension not in ['jpg', 'jpeg', 'png', 'webp']:
        # Fallback to extension from content type if needed
        if file.content_type == 'image/jpeg':
            file_extension = 'jpg'
        elif file.content_type == 'image/png':
            file_extension = 'png'
        elif file.content_type == 'image/webp':
            file_extension = 'webp'
    
    unique_filename = f"{uuid.uuid4().hex}.{file_extension}"
    file_path = os.path.join(upload_dir, unique_filename)
    
    # Save the file
    with open(file_path, "wb") as buffer:
        content = file.file.read()
        buffer.write(content)
    
    # Return relative path for database storage
    return os.path.relpath(file_path, settings.base_path)

@router.post("/service-requests", response_model=ServiceRequestResponse, status_code=status.HTTP_201_CREATED)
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
    db = SessionLocal()
    try:
        # Validate form fields
        request_data = ServiceRequestCreate(
            first_name=first_name,
            last_name=last_name,
            phone=phone,
            city=city,
            area=area,
            project_address=project_address,
            project_location=project_location,
            project_description=project_description
        )
        
        # If image is provided, validate it
        image_path = None
        if image:
            is_valid, error_message = validate_image_file(image)
            if not is_valid:
                raise HTTPException(status_code=422, detail=error_message)
            
            # Save the image and get path
            image_path = save_uploaded_image(image)
        
        # Create service request (database operation first)
        db_request = ServiceRequest(
            first_name=request_data.first_name,
            last_name=request_data.last_name,
            phone=request_data.phone,
            city=request_data.city,
            area=request_data.area,
            project_address=request_data.project_address,
            project_location=request_data.project_location,
            project_description=request_data.project_description,
            image_path=image_path
        )
        
        db.add(db_request)
        db.commit()
        db.refresh(db_request)
        
        # Send email AFTER successful database commit (critical order)
        if settings.email_enabled:
            success = send_service_request_email(db_request, image_path)
            
            # Update email status in database
            if success:
                db_request.email_status = EmailStatus.sent
                db_request.email_sent_at = func.now()
            else:
                db_request.email_status = EmailStatus.failed
                db_request.email_attempts += 1
                # Note: We don't store the full error to avoid exposing secrets
                db_request.email_last_error = "Failed to send email"
            
            db.commit()
        
        return db_request
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail="Failed to create service request")
    finally:
        db.close()
