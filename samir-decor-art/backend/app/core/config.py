from pydantic_settings import SettingsConfigDict
from pydantic import BaseSettings

class Settings(BaseSettings):
    app_name: str = "Samir Decor Art"
    database_url: str = "sqlite:///./app.db"
    
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

settings = Settings()
