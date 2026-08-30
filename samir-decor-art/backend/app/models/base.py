from sqlalchemy import Column, Integer, String
from app.database.session import Base

class BaseModel(Base):
    __abstract__ = True
