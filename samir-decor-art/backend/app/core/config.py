from pydantic_settings import SettingsConfigDict
from pydantic import BaseSettings
import os
from typing import Optional

class Settings(BaseSettings):
    app_name: str = "Samir Decor Art"
    database_url: str = "sqlite:///./app.db"
    base_path: str = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    
    # SMTP Configuration
    smtp_host: Optional[str] = None
    smtp_port: Optional[int] = None
    smtp_username: Optional[str] = None
    smtp_password: Optional[str] = None
    smtp_from_email: Optional[str] = None
    smtp_to_email: Optional[str] = None
    
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

settings = Settings()
