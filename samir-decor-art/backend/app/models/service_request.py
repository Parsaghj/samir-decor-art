from sqlalchemy import Column, Integer, String, Text, DateTime, func
from app.database.session import Base

class ServiceRequest(Base):
    __tablename__ = "service_requests"

    id = Column(Integer, primary_key=True, index=True)
    first_name = Column(String(100), nullable=False)
    last_name = Column(String(100), nullable=False)
    phone = Column(String(50), nullable=False)
    city = Column(String(100), nullable=False)
    area = Column(Integer, nullable=False)
    project_address = Column(Text, nullable=False)
    project_location = Column(String(200), nullable=False)
    project_description = Column(Text, nullable=False)
    image_path = Column(String(500), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
