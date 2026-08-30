from pydantic_settings import SettingsConfigDict
from pydantic import BaseSettings
import os

class Settings(BaseSettings):
    app_name: str = "Samir Decor Art"
    database_url: str = "sqlite:///./app.db"
    base_path: str = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

settings = Settings()
